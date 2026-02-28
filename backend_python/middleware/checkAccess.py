from fastapi import Request, HTTPException, Depends
from bson import ObjectId
from middleware.auth import protect
from config.db import get_db

async def check_access(course_id: str, current_user: dict = Depends(protect)):
    """
    Middleware/Dependency to check if user has purchased the course.
    Teachers and Admins are granted automatic access.
    """
    if current_user.get("role") in ["admin", "teacher"]:
        return current_user

    if not course_id or course_id == "undefined":
        raise HTTPException(status_code=400, detail="courseId is required to check access")

    db = get_db()
    
    # Verify course exists
    course = await db.courses.find_one({"_id": ObjectId(course_id)})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    # Check payment
    payment = await db.payments.find_one({
        "user": current_user["_id"],
        "course": ObjectId(course_id)
    }, sort=[("createdAt", -1)])
    
    if not payment or payment.get("status") != "completed":
        raise HTTPException(
            status_code=403, 
            detail={
                "message": "Payment required to access this course content",
                "redirectUrl": f"/student/courses/{course_id}/intro"
            }
        )
        
    return current_user
