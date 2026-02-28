from fastapi import APIRouter, HTTPException, Depends
from bson import ObjectId
from datetime import datetime, timezone
from models.User import UserCreate
from config.db import get_db
from middleware.role import authorize_roles
from routes.auth import get_password_hash # Reusing from auth

router = APIRouter()

@router.post("/teachers")
async def add_teacher(user: UserCreate, current_user: dict = Depends(authorize_roles("admin"))):
    db = get_db()
    
    user_exists = await db.users.find_one({"email": user.email})
    if user_exists:
        raise HTTPException(status_code=400, detail="User already exists")

    hashed_password = get_password_hash(user.password)
    
    new_teacher = {
        "name": user.name,
        "email": user.email,
        "password": hashed_password,
        "role": "teacher",
        "isBlocked": False,
        "avatar": "default-avatar.png",
        "createdAt": datetime.now(timezone.utc),
        "updatedAt": datetime.now(timezone.utc)
    }
    
    result = await db.users.insert_one(new_teacher)
    new_teacher["_id"] = str(result.inserted_id)
    del new_teacher["password"]
    
    return {"success": True, "message": "Teacher added successfully", "teacher": new_teacher}

@router.put("/users/{id}/block")
async def toggle_block_user(id: str, current_user: dict = Depends(authorize_roles("admin"))):
    db = get_db()
    
    user = await db.users.find_one({"_id": ObjectId(id)})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    if user["role"] == "admin":
        raise HTTPException(status_code=400, detail="Cannot block an admin")

    new_status = not user.get("isBlocked", False)
    
    await db.users.update_one(
        {"_id": ObjectId(id)},
        {"$set": {"isBlocked": new_status, "updatedAt": datetime.now(timezone.utc)}}
    )
    
    return {
        "success": True,
        "message": f"User {'blocked' if new_status else 'unblocked'} successfully",
        "isBlocked": new_status
    }

@router.get("/analytics")
async def get_analytics(current_user: dict = Depends(authorize_roles("admin"))):
    db = get_db()
    
    total_students = await db.users.count_documents({"role": "student"})
    total_teachers = await db.users.count_documents({"role": "teacher"})
    total_courses = await db.courses.count_documents({})
    
    # Calculate total revenue from completed payments
    revenue_pipeline = [
        {"$match": {"status": "completed"}},
        {"$group": {"_id": None, "totalRevenue": {"$sum": "$amount"}}}
    ]
    revenue_result = await db.payments.aggregate(revenue_pipeline).to_list(1)
    total_revenue = revenue_result[0]["totalRevenue"] if revenue_result else 0
    
    return {
        "success": True,
        "analytics": {
            "totalStudents": total_students,
            "totalTeachers": total_teachers,
            "totalCourses": total_courses,
            "totalRevenue": total_revenue
        }
    }
