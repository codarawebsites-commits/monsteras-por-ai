"""Sync the plants collection with seed_extra (preview DB maintenance)."""
import asyncio
import os
import sys

sys.path.insert(0, "/app/backend")
from dotenv import load_dotenv  # noqa: E402

load_dotenv("/app/backend/.env")
from motor.motor_asyncio import AsyncIOMotorClient  # noqa: E402
from seed_extra import SEED  # noqa: E402

FIELDS = ("popular", "summary", "rare", "variegated", "novidade", "img", "name", "order", "tag", "tips", "light", "water")


async def main():
    db = AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
    for p in SEED:
        existing = await db.plants.find_one({"id": p["id"]})
        if existing is None:
            await db.plants.insert_one(dict(p))
        else:
            await db.plants.update_one({"id": p["id"]}, {"$set": {k: p[k] for k in FIELDS}})
    print(await db.plants.count_documents({"deleted": {"$ne": True}}))


asyncio.run(main())
