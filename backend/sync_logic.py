"""Sincronização do banco com os dados de seed (preços, imagens, notas, potes).

A mesma lógica alimenta dois caminhos:
- scripts/sync_plants.py (Shell do Render)
- POST /api/admin/sync (botão "Sincronizar banco" no painel do dono)

Não duplique esta lógica: qualquer mudança no que a sincronização atualiza
vai aqui, e os dois caminhos passam a usá-la.
"""
from seed_extra import SEED, REMOVED

FIELDS = ("popular", "summary", "rare", "variegated", "novidade", "img", "name", "order", "tag", "tips", "light", "water",
          "prices", "oldPrices", "note", "pot", "potGuide")


async def run_sync(db):
    """Aplica SEED em db.plants e marca REMOVED como apagadas.

    Devolve um resumo: quantas plantas foram inseridas, atualizadas e
    removidas, e quantas ficam ativas no final.
    """
    inserted = 0
    updated = 0
    for p in SEED:
        existing = await db.plants.find_one({"id": p["id"]})
        if existing is None:
            await db.plants.insert_one(dict(p))
            inserted += 1
        else:
            upd = {k: p.get(k) for k in FIELDS}
            for k in ("stock", "featured"):
                if k not in existing and k in p:
                    upd[k] = p[k]
            await db.plants.update_one({"id": p["id"]}, {"$set": upd})
            updated += 1
    removed = 0
    for rid in REMOVED:
        res = await db.plants.update_one({"id": rid}, {"$set": {"deleted": True}})
        removed += res.matched_count
    active = await db.plants.count_documents({"deleted": {"$ne": True}})
    return {"inserted": inserted, "updated": updated, "removed": removed, "active": active}
