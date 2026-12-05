"""Sync the plants collection with seed_extra (preview DB maintenance)."""
import asyncio
import os
import sys

sys.path.insert(0, "/app/backend")
from dotenv import load_dotenv  # noqa: E402

load_dotenv("/app/backend/.env")
from motor.motor_asyncio import AsyncIOMotorClient  # noqa: E402
from sync_logic import run_sync  # noqa: E402


async def main():
    db = AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
    summary = await run_sync(db)
    print(f"inseridas: {summary['inserted']} | atualizadas: {summary['updated']} | removidas: {summary['removed']}")
    print(summary["active"])


asyncio.run(main())
