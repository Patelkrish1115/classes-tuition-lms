from typing import Optional
from pydantic import BaseModel, Field
from bson import ObjectId
from datetime import datetime
from models.User import PyObjectId

class AnnouncementCreate(BaseModel):
    title: str = Field(..., min_length=1)
    content: str = Field(..., min_length=1)
    course: Optional[str] = None # Optional Course ID string for input
    priority: str = "normal" # low, normal, high

class AnnouncementModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    title: str
    content: str
    author: PyObjectId # Reference to User ID
    course: Optional[PyObjectId] = None # Optional Reference to Course ID
    priority: str = "normal" # low, normal, high
    createdAt: Optional[datetime] = None
    updatedAt: Optional[datetime] = None

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
