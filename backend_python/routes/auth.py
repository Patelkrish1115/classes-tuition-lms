import os
import jwt
from datetime import datetime, timedelta, timezone
from fastapi import APIRouter, HTTPException, Depends
from passlib.context import CryptContext
from models.User import UserCreate, UserLogin, UserResponse
from config.db import get_db
from middleware.auth import protect
from bson import ObjectId

router = APIRouter()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def generate_token(user_id: str):
    secret = os.getenv("JWT_SECRET", "your_jwt_secret_key_here")
    payload = {
        "id": user_id,
        "exp": datetime.now(timezone.utc) + timedelta(days=30),
        "iat": datetime.now(timezone.utc)
    }
    return jwt.encode(payload, secret, algorithm="HS256")

@router.post("/register")
async def register(user: UserCreate):
    db = get_db()
    user_exists = await db.users.find_one({"email": user.email})
    if user_exists:
        raise HTTPException(status_code=400, detail="User already exists")

    hashed_password = get_password_hash(user.password)
    
    new_user = {
        "name": user.name,
        "email": user.email,
        "password": hashed_password,
        "role": "student",
        "isBlocked": False,
        "avatar": "default-avatar.png",
        "createdAt": datetime.now(timezone.utc),
        "updatedAt": datetime.now(timezone.utc)
    }
    
    result = await db.users.insert_one(new_user)
    
    # Generate Token
    token = generate_token(str(result.inserted_id))
    
    # Safe User Object
    new_user["_id"] = str(result.inserted_id)
    del new_user["password"]
    
    return {
        "success": True,
        "user": new_user,
        "token": token
    }

@router.post("/login")
async def login(credentials: UserLogin):
    db = get_db()
    user = await db.users.find_one({"email": credentials.email})
    
    if not user or not verify_password(credentials.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
        
    if user.get("isBlocked"):
        raise HTTPException(status_code=403, detail="Your account has been blocked by the administration")

    token = generate_token(str(user["_id"]))
    
    user["_id"] = str(user["_id"])
    del user["password"]
    
    return {
        "success": True,
        "user": user,
        "token": token
    }

@router.get("/me")
async def get_me(current_user: dict = Depends(protect)):
    user = dict(current_user)
    user["_id"] = str(user["_id"])
    if "password" in user:
        del user["password"]
        
    return {
        "success": True,
        "user": user
    }
