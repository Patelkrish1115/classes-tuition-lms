import os
import jwt
from fastapi import Request, HTTPException, Security, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson import ObjectId
from config.db import get_db

security = HTTPBearer()

async def protect(credentials: HTTPAuthorizationCredentials = Security(security)):
    token = credentials.credentials
    if not token:
        raise HTTPException(status_code=401, detail="Not authorized, no token")

    try:
        # Decode the token
        secret = os.getenv("JWT_SECRET", "your_jwt_secret_key_here")
        decoded = jwt.decode(token, secret, algorithms=["HS256"])
        
        # Fetch user
        db = get_db()
        user = await db.users.find_one({"_id": ObjectId(decoded["id"])})
        
        if not user:
            raise HTTPException(status_code=401, detail="Not authorized, user not found")
        
        if user.get("isBlocked"):
            raise HTTPException(status_code=403, detail="Your account has been blocked by the administration")
            
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Not authorized, token expired")
    except Exception as e:
        raise HTTPException(status_code=401, detail="Not authorized, token failed")
