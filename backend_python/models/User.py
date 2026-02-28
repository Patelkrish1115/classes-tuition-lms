from typing import Optional
from pydantic import BaseModel, EmailStr, Field
from bson import ObjectId
from datetime import datetime

# Helper to map MongoDB ObjectId to string for Pydantic
class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v, handler):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, core_schema, handler):
        return {"type": "string"}

# Pydantic Model for API Input (Registration)
class UserCreate(BaseModel):
    name: str = Field(..., min_length=1)
    email: EmailStr
    password: str = Field(..., min_length=6)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

# Pydantic Model representing the DB representation
class UserModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    email: EmailStr
    password: str # Hashed password
    role: str = "student" # 'student', 'teacher', 'admin'
    isBlocked: bool = False
    avatar: str = "default-avatar.png"
    createdAt: Optional[datetime] = None
    updatedAt: Optional[datetime] = None

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

# Pydantic Model for Safe API Output (Excluding password)
class UserResponse(BaseModel):
    id: str = Field(alias="_id")
    name: str
    email: EmailStr
    role: str
    isBlocked: bool
    avatar: str

    class Config:
        populate_by_name = True
