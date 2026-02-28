import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

# Get MongoDB URI from environment or default
MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017/classes_tuition")

client = AsyncIOMotorClient(MONGODB_URI)
db = client.get_database() # Retrieves database automatically from connection string

def get_db():
    return db
