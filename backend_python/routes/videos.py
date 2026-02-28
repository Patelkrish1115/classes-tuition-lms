import os
import httpx
from fastapi import APIRouter, HTTPException, Depends
from bson import ObjectId
from datetime import datetime, timezone
from models.Video import VideoCreate
from config.db import get_db
from middleware.auth import protect
from middleware.role import authorize_roles
from middleware.checkAccess import check_access

router = APIRouter()

# Helper to serialize Mongo documents
def serialize_video(video: dict) -> dict:
    video["_id"] = str(video["_id"])
    video["course"] = str(video["course"])
    return video

@router.get("/course/{courseId}")
async def get_course_videos(courseId: str, current_user: dict = Depends(check_access)):
    db = get_db()
    cursor = db.videos.find({"course": ObjectId(courseId)}).sort("order", 1)
    
    videos = []
    async for doc in cursor:
        videos.append(serialize_video(doc))
        
    return {"success": True, "count": len(videos), "videos": videos}

@router.post("/")
async def create_video(video: VideoCreate, current_user: dict = Depends(authorize_roles("teacher", "admin"))):
    db = get_db()
    
    # Check if course exists
    course = await db.courses.find_one({"_id": ObjectId(video.courseId)})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    # Check if user owns the course
    if current_user["role"] != "admin" and str(course["teacher"]) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized to add video to this course")

    new_video = {
        "title": video.title,
        "description": video.description,
        "videoUrl": video.videoUrl,
        "course": ObjectId(video.courseId),
        "duration": video.duration,
        "order": video.order,
        "createdAt": datetime.now(timezone.utc),
        "updatedAt": datetime.now(timezone.utc)
    }
    
    result = await db.videos.insert_one(new_video)
    new_video["_id"] = str(result.inserted_id)
    new_video["course"] = str(new_video["course"])
    
    return {"success": True, "video": new_video}

@router.delete("/{id}")
async def delete_video(id: str, current_user: dict = Depends(authorize_roles("teacher", "admin"))):
    db = get_db()
    
    video = await db.videos.find_one({"_id": ObjectId(id)})
    if not video:
        raise HTTPException(status_code=404, detail="Video not found")
        
    course = await db.courses.find_one({"_id": video["course"]})
    
    if current_user["role"] != "admin" and course and str(course["teacher"]) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized to delete this video")
        
    await db.videos.delete_one({"_id": ObjectId(id)})
    return {"success": True, "message": "Video removed"}

@router.post("/upload-token")
async def get_upload_token(current_user: dict = Depends(authorize_roles("teacher", "admin"))):
    """Generate a Cloudflare Stream Direct Upload Token"""
    account_id = os.getenv("CLOUDFLARE_ACCOUNT_ID")
    api_token = os.getenv("CLOUDFLARE_API_TOKEN")
    
    if not account_id or not api_token:
        raise HTTPException(status_code=500, detail="Cloudflare credentials not configured")
        
    # Example integration with httpx
    url = f"https://api.cloudflare.com/client/v4/accounts/{account_id}/stream/direct_upload"
    headers = {
        "Authorization": f"Bearer {api_token}",
        "Content-Type": "application/json"
    }
    data = {"maxDurationSeconds": 7200, "creator": str(current_user["_id"])}

    async with httpx.AsyncClient() as client:
        response = await client.post(url, headers=headers, json=data)
        
        if response.status_code != 200:
            raise HTTPException(status_code=500, detail="Failed to get upload token from Cloudflare")
            
        result = response.json()
        
        return {
            "success": True,
            "uploadUrl": result["result"]["uploadURL"],
            "uid": result["result"]["uid"]
        }
