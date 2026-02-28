from fastapi import APIRouter, HTTPException, Depends, Query
from bson import ObjectId
from datetime import datetime, timezone
from typing import Optional
from models.Course import CourseCreate, CourseUpdate
from config.db import get_db
from middleware.auth import protect
from middleware.role import authorize_roles

router = APIRouter()

# Helper to serialize Mongo documents
def serialize_course(course: dict) -> dict:
    course["_id"] = str(course["_id"])
    if "teacher" in course and isinstance(course["teacher"], dict):
        course["teacher"]["_id"] = str(course["teacher"]["_id"])
    elif "teacher" in course and isinstance(course["teacher"], ObjectId):
        course["teacher"] = str(course["teacher"])
        
    if "studentsEnrolled" in course:
        course["studentsEnrolled"] = [str(sid) for sid in course["studentsEnrolled"]]
    return course

@router.get("/")
async def get_courses(category: Optional[str] = None):
    db = get_db()
    query = {}
    if category:
        query["category"] = category
        
    cursor = db.courses.find(query).sort("createdAt", -1)
    courses = []
    async for doc in cursor:
        courses.append(serialize_course(doc))
        
    return {"success": True, "count": len(courses), "courses": courses}

@router.get("/{id}")
async def get_course(id: str):
    db = get_db()
    
    # Aggregation to populate teacher details
    pipeline = [
        {"$match": {"_id": ObjectId(id)}},
        {"$lookup": {
            "from": "users",
            "localField": "teacher",
            "foreignField": "_id",
            "as": "teacherInfo"
        }},
        {"$unwind": {"path": "$teacherInfo", "preserveNullAndEmptyArrays": True}}
    ]
    
    result = await db.courses.aggregate(pipeline).to_list(length=1)
    
    if not result:
        raise HTTPException(status_code=404, detail="Course not found")
        
    course = result[0]
    
    # Format the teacher info
    if "teacherInfo" in course:
        course["teacher"] = {
            "_id": str(course["teacherInfo"]["_id"]),
            "name": course["teacherInfo"].get("name"),
            "avatar": course["teacherInfo"].get("avatar")
        }
        del course["teacherInfo"]
        
    return {"success": True, "course": serialize_course(course)}

@router.post("/")
async def create_course(course: CourseCreate, current_user: dict = Depends(authorize_roles("admin", "teacher"))):
    db = get_db()
    
    new_course = course.dict()
    new_course["teacher"] = current_user["_id"]
    new_course["studentsEnrolled"] = []
    new_course["createdAt"] = datetime.now(timezone.utc)
    new_course["updatedAt"] = datetime.now(timezone.utc)
    
    result = await db.courses.insert_one(new_course)
    new_course["_id"] = str(result.inserted_id)
    new_course["teacher"] = str(new_course["teacher"])
    
    return {"success": True, "course": new_course}

@router.put("/{id}")
async def update_course(id: str, updates: CourseUpdate, current_user: dict = Depends(authorize_roles("admin", "teacher"))):
    db = get_db()
    
    course = await db.courses.find_one({"_id": ObjectId(id)})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    # Make sure teacher is the owner, or user is admin
    if current_user["role"] != "admin" and str(course["teacher"]) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized to update this course")
        
    update_data = {k: v for k, v in updates.dict().items() if v is not None}
    if not update_data:
        return {"success": True, "course": serialize_course(course)}
        
    update_data["updatedAt"] = datetime.now(timezone.utc)
    
    await db.courses.update_one({"_id": ObjectId(id)}, {"$set": update_data})
    
    updated_course = await db.courses.find_one({"_id": ObjectId(id)})
    return {"success": True, "course": serialize_course(updated_course)}

@router.delete("/{id}")
async def delete_course(id: str, current_user: dict = Depends(authorize_roles("admin", "teacher"))):
    db = get_db()
    
    course = await db.courses.find_one({"_id": ObjectId(id)})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    if current_user["role"] != "admin" and str(course["teacher"]) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized to update this course")
        
    await db.courses.delete_one({"_id": ObjectId(id)})
    return {"success": True, "message": "Course removed"}
