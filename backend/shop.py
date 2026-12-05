import os
import uuid
import json
import logging
import asyncio
from datetime import datetime, timezone
from typing import Optional, Literal

import httpx
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Request
from fastapi.responses import Response, StreamingResponse
from pydantic import BaseModel, Field
from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone

from auth import verify_password, create_access_token, make_current_admin, seed_admin
from storage import put_object, get_object, init_storage, APP_NAME
from seed_extra import SEED

log = logging.getLogger("shop")
Cat = Literal["monsteras", "anthurios", "philodendros", "alocasias", "begonias", "outras"]


class PlantIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    cat: Cat
    tag: str = Field(default="", max_length=40)
    popular: str = Field(default="", max_length=120)
    summary: str = Field(default="", max_length=300)
    rare: bool = False
    variegated: bool = False
    novidade: bool = False
    featured: bool = False
    stock: int = Field(default=0, ge=0)
    light: str = Field(default="", max_length=120)
    water: str = Field(default="", max_length=120)
    tips: str = Field(default="", max_length=800)
    img: str = Field(min_length=1)
    available: bool = True
    prices: Optional[dict] = None
    oldPrices: Optional[dict] = None
    note: str = ""
    pot: str = ""
    potGuide: bool = False


class PlantPatch(BaseModel):
    name: Optional[str] = None
    cat: Optional[Cat] = None
    tag: Optional[str] = None
    popular: Optional[str] = None
    summary: Optional[str] = None
    rare: Optional[bool] = None
    variegated: Optional[bool] = None
    novidade: Optional[bool] = None
    featured: Optional[bool] = None
    stock: Optional[int] = Field(default=None, ge=0)
    light: Optional[str] = None
    water: Optional[str] = None
    tips: Optional[str] = None
    img: Optional[str] = None
    available: Optional[bool] = None
    prices: Optional[dict] = None
    oldPrices: Optional[dict] = None
    note: Optional[str] = None
    pot: Optional[str] = None
    potGuide: Optional[bool] = None


class LoginIn(BaseModel):
    email: str
    password: str


class ChatIn(BaseModel):
    session_id: str = Field(min_length=6, max_length=80)
    message: str = Field(min_length=1, max_length=600)


ALLOWED = {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic"}
IG_FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp"
IG_CACHE_SECONDS = 1800
IG_API = "https://graph.instagram.com/v25.0"
ASSISTANT_MODEL = ("anthropic", "claude-haiku-5-5")
ASSISTANT_SYSTEM = (
    "Você é a atendente virtual da 'Monsteras por aí', um ateliê de plantas de folhagem em Goiatuba-GO. "
    "Sua missão é ajudar o cliente a escolher a muda ideal conforme a LUZ e o ESPAÇO que ele descrever. "
    "Recomende SOMENTE plantas que estão no catálogo abaixo, usando o nome exato. Sugira de 1 a 3 mudas, "
    "explicando em poucas palavras por que combinam com o ambiente dele e um cuidado principal (luz/rega). "
    "Seja calorosa, acolhedora e objetiva (máximo ~120 palavras). Informe os preços do catálogo quando perguntarem "
    "(tamanho P/M/G/GG e promoção, quando houver) e lembre que o pagamento é só via Pix pelo WhatsApp. "
    "Não invente preços fora do catálogo. Se faltar informação, faça 1 pergunta curta sobre a luz ou o espaço. "
    "Responda sempre em português do Brasil.\n\nCATÁLOGO DISPONÍVEL:\n{catalog}"
)


def _brl(n):
    return f"R$ {n:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def build_router(db) -> APIRouter:
    r = APIRouter(prefix="/api")
    admin = make_current_admin(db)

    async def startup():
        await db.users.create_index("email", unique=True)
        await db.plants.create_index("id", unique=True)
        await db.plants.create_index("order")
        await db.login_attempts.create_index("identifier")
        await db.instagram_media.create_index("id", unique=True)
        await db.assistant_messages.create_index("session_id")
        await seed_admin(db)
        if await db.plants.count_documents({}) == 0:
            await db.plants.insert_many([dict(p) for p in SEED])
        try:
            await asyncio.to_thread(init_storage)
        except Exception as e:
            log.error("Storage init failed: %s", e)
    r.startup = startup

    @r.post("/auth/login")
    async def login(body: LoginIn, request: Request):
        email = body.email.strip().lower()
        ident = f"{request.client.host if request.client else 'x'}:{email}"
        att = await db.login_attempts.find_one({"identifier": ident})
        now = datetime.now(timezone.utc).timestamp()
        if att and att.get("count", 0) >= 5 and now - att.get("last", 0) < 900:
            raise HTTPException(429, "Muitas tentativas. Tente novamente em 15 minutos.")
        user = await db.users.find_one({"email": email})
        if not user or not verify_password(body.password, user["password_hash"]):
            await db.login_attempts.update_one({"identifier": ident}, {"$inc": {"count": 1}, "$set": {"last": now}}, upsert=True)
            raise HTTPException(401, "E-mail ou senha incorretos")
        await db.login_attempts.update_one({"identifier": ident}, {"$set": {"count": 0}})
        return {"token": create_access_token(str(user["_id"]), email), "email": email}

    @r.get("/auth/me")
    async def me(user=Depends(admin)):
        return user

    @r.get("/plants")
    async def list_plants():
        return await db.plants.find({"deleted": {"$ne": True}}, {"_id": 0}).sort("order", 1).to_list(500)

    @r.post("/admin/plants")
    async def create_plant(body: PlantIn, _=Depends(admin)):
        last = await db.plants.find_one({}, {"order": 1}, sort=[("order", -1)])
        doc = {"id": str(uuid.uuid4()), **body.model_dump(), "order": (last or {}).get("order", 0) + 1}
        await db.plants.insert_one(dict(doc))
        return doc

    @r.patch("/admin/plants/{pid}")
    async def update_plant(pid: str, body: PlantPatch, _=Depends(admin)):
        changes = {k: v for k, v in body.model_dump().items() if v is not None}
        res = await db.plants.find_one_and_update({"id": pid, "deleted": {"$ne": True}}, {"$set": changes}, projection={"_id": 0}, return_document=True)
        if not res:
            raise HTTPException(404, "Planta não encontrada")
        return res

    @r.delete("/admin/plants/{pid}")
    async def delete_plant(pid: str, _=Depends(admin)):
        res = await db.plants.update_one({"id": pid}, {"$set": {"deleted": True}})
        if not res.matched_count:
            raise HTTPException(404, "Planta não encontrada")
        return {"ok": True}

    @r.post("/admin/upload")
    async def upload(file: UploadFile = File(...), _=Depends(admin)):
        ext = ALLOWED.get(file.content_type or "")
        if not ext:
            raise HTTPException(400, "Envie uma imagem JPG, PNG, WEBP ou HEIC")
        data = await file.read()
        if len(data) > 10 * 1024 * 1024:
            raise HTTPException(400, "Imagem maior que 10 MB")
        path = f"{APP_NAME}/plants/{uuid.uuid4()}.{ext}"
        result = await asyncio.to_thread(put_object, path, data, file.content_type)
        await db.files.insert_one({"id": str(uuid.uuid4()), "storage_path": result["path"], "original_filename": file.filename,
                                   "content_type": file.content_type, "size": result.get("size"), "is_deleted": False,
                                   "created_at": datetime.now(timezone.utc).isoformat()})
        return {"url": f"/api/files/{result['path']}"}

    @r.get("/files/{path:path}")
    async def file(path: str):
        rec = await db.files.find_one({"storage_path": path, "is_deleted": False}, {"_id": 0})
        if not rec:
            raise HTTPException(404, "Arquivo não encontrado")
        data, ctype = await asyncio.to_thread(get_object, path)
        return Response(content=data, media_type=rec.get("content_type") or ctype, headers={"Cache-Control": "public, max-age=86400"})

    async def resolve_ig_user_id(token: str) -> Optional[str]:
        uid = os.environ.get("INSTAGRAM_USER_ID")
        if uid:
            return uid
        meta = await db.meta.find_one({"key": "ig_user_id"})
        if meta and meta.get("value"):
            return meta["value"]
        try:
            async with httpx.AsyncClient(timeout=15) as c:
                resp = await c.get(f"{IG_API}/me", params={"fields": "user_id,username", "access_token": token})
            resp.raise_for_status()
            uid = str(resp.json().get("user_id"))
        except Exception:
            log.error("Instagram /me lookup failed")
            return None
        await db.meta.update_one({"key": "ig_user_id"}, {"$set": {"value": uid}}, upsert=True)
        return uid

    @r.get("/instagram/media")
    async def instagram():
        token = os.environ.get("INSTAGRAM_ACCESS_TOKEN")
        cached = await db.instagram_media.find({}, {"_id": 0}).sort("timestamp", -1).limit(8).to_list(8)
        if not token:
            return {"data": [], "configured": False}
        uid = await resolve_ig_user_id(token)
        if not uid:
            return {"data": cached, "configured": True, "stale": True}
        meta = await db.meta.find_one({"key": "ig_cached_at"})
        fresh = meta and datetime.now(timezone.utc).timestamp() - meta["value"] < IG_CACHE_SECONDS
        if fresh and cached:
            return {"data": cached, "configured": True}
        try:
            async with httpx.AsyncClient(timeout=15) as c:
                resp = await c.get(f"{IG_API}/{uid}/media", params={"fields": IG_FIELDS, "limit": 8, "access_token": token})
            resp.raise_for_status()
            posts = resp.json().get("data", [])
        except Exception:
            log.error("Instagram API request failed")
            return {"data": cached, "configured": True, "stale": True}
        for p in posts:
            await db.instagram_media.replace_one({"id": p["id"]}, dict(p), upsert=True)
        await db.meta.update_one({"key": "ig_cached_at"}, {"$set": {"value": datetime.now(timezone.utc).timestamp()}}, upsert=True)
        return {"data": posts[:8], "configured": True}

    @r.post("/assistant/chat")
    async def assistant_chat(body: ChatIn):
        key = os.environ.get("EMERGENT_LLM_KEY")
        if not key:
            raise HTTPException(503, "Assistente indisponível no momento.")
        plants = await db.plants.find(
            {"deleted": {"$ne": True}, "available": {"$ne": False}},
            {"_id": 0, "name": 1, "popular": 1, "cat": 1, "light": 1, "water": 1, "rare": 1, "prices": 1, "oldPrices": 1},
        ).sort("order", 1).to_list(200)
        catalog = "\n".join(
            f"- {p['name']}" + (f" ({p['popular']})" if p.get("popular") else "")
            + f" | {p.get('cat','')} | luz: {p.get('light','')} | rega: {p.get('water','')}"
            + (f" | preços: " + ", ".join(f"{k} {_brl(v)}" for k, v in (p.get("prices") or {}).items()) if p.get("prices") else "")
            + (f" | promoção: " + ", ".join(f"{k} de {_brl(v)}" for k, v in (p.get("oldPrices") or {}).items()) if p.get("oldPrices") else "")
            + (" | rara" if p.get("rare") else "")
            for p in plants
        ) or "- (catálogo vazio)"

        history = await db.assistant_messages.find(
            {"session_id": body.session_id}, {"_id": 0, "role": 1, "content": 1}
        ).sort("ts", 1).to_list(20)
        transcript = "".join(
            f"\n{'Cliente' if m['role'] == 'user' else 'Atendente'}: {m['content']}" for m in history
        )
        system = ASSISTANT_SYSTEM.format(catalog=catalog)
        if transcript:
            system += "\n\nHISTÓRICO DA CONVERSA ATÉ AGORA:" + transcript

        now = datetime.now(timezone.utc).isoformat()
        await db.assistant_messages.insert_one({"session_id": body.session_id, "role": "user", "content": body.message, "ts": now})

        chat = LlmChat(api_key=key, session_id=body.session_id, system_message=system).with_model(*ASSISTANT_MODEL)

        async def gen():
            parts = []
            try:
                async for event in chat.stream_message(UserMessage(text=body.message)):
                    if isinstance(event, TextDelta):
                        parts.append(event.content)
                        yield f"data: {json.dumps({'delta': event.content})}\n\n"
                    elif isinstance(event, StreamDone):
                        break
            except Exception as e:
                log.error("Assistant stream failed: %s", e)
                yield f"data: {json.dumps({'error': 'Desculpe, tive um problema. Tente novamente.'})}\n\n"
            answer = "".join(parts).strip()
            if answer:
                await db.assistant_messages.insert_one({"session_id": body.session_id, "role": "assistant", "content": answer, "ts": datetime.now(timezone.utc).isoformat()})
            yield f"data: {json.dumps({'done': True})}\n\n"

        return StreamingResponse(gen(), media_type="text/event-stream", headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})

    return r
