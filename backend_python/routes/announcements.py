from fastapi import APIRouter, HTTPException, Depends
from bson import ObjectId
from datetime import datetime, timezone
from typing import Optional
from models.Announcement import AnnouncementCreate
from config.db import get_db
from middleware.auth import protect
from middleware.role import authorize_roles

router = APIRouter()

def serialize_announcement(doc: dict) -> dict:
    doc["_id"] = str(doc["_id"])
    doc["author"] = str(doc["author"])
    if doc.get("course"):
        doc["course"] = str(doc["course"])
    return doc

@router.post("/")
async def create_announcement(announce: AnnouncementCreate, current_user: dict = Depends(authorize_roles("teacher", "admin"))):
    db = get_db()
    
    new_announcement = {
        "title": announce.title,
        "content": announce.content,
        "author": current_user["_id"],
        "priority": announce.priority,
        "createdAt": datetime.now(timezone.utc),
        "updatedAt": datetime.now(timezone.utc)
    }
    
    if announce.course:
        course = await db.courses.find_one({"_id": ObjectId(announce.course)})
        if not course:
            raise HTTPException(status_code=404, detail="Course not found")
        # Ensure teacher owns the course or is admin
        if current_user["role"] != "admin" and str(course["teacher"]) != str(current_user["_id"]):
             raise HTTPException(status_code=403, detail="Not authorized to post announcement for this course")
        new_announcement["course"] = ObjectId(announce.course)
        
    result = await db.announcements.insert_one(new_announcement)
    new_announcement["_id"] = str(result.inserted_id)
    new_announcement["author"] = str(new_announcement["author"])
    if "course" in new_announcement:
        new_announcement["course"] = str(new_announcement["course"])
        
    return {"success": True, "announcement": new_announcement}

@router.get("/")
async def get_announcements(courseId: Optional[str] = None, current_user: dict = Depends(protect)):
    db = get_db()
    
    query = {"course": None} # Global announcements by default
    
    if courseId:
        query = {"$or": [
            {"course": None},
            {"course": ObjectId(courseId)}
        ]}
        
    cursor = db.announcements.find(query).sort("createdAt", -1)
    
    announcements = []
    async for doc in cursor:
        announcements.append(serialize_announcement(doc))
        
    return {"success": True, "count": len(announcements), "announcements": announcements}
