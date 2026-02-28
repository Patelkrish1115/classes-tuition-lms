from typing import Optional
from pydantic import BaseModel, Field
from bson import ObjectId
from datetime import datetime
from models.User import PyObjectId

class VideoCreate(BaseModel):
    title: str = Field(..., min_length=1)
    description: Optional[str] = ""
    videoUrl: str = Field(..., min_length=1)
    courseId: str # Using str for input parsing
    duration: Optional[str] = None
    order: Optional[int] = 0

class VideoUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    videoUrl: Optional[str] = None
    duration: Optional[str] = None
    order: Optional[int] = None

class VideoModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    title: str
    description: str = ""
    videoUrl: str
    course: PyObjectId # Reference to Course ID
    duration: Optional[str] = None
    order: int = 0
    createdAt: Optional[datetime] = None
    updatedAt: Optional[datetime] = None

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
