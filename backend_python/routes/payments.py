import os
import hmac
import hashlib
import razorpay
from fastapi import APIRouter, HTTPException, Depends
from bson import ObjectId
from datetime import datetime, timezone
from models.Payment import PaymentCreate, PaymentVerify
from config.db import get_db
from middleware.auth import protect
from middleware.role import authorize_roles

router = APIRouter()

def get_razorpay_client():
    key_id = os.getenv("RAZORPAY_KEY_ID")
    key_secret = os.getenv("RAZORPAY_KEY_SECRET")
    if not key_id or not key_secret:
        return None
    return razorpay.Client(auth=(key_id, key_secret))

def serialize_payment(payment: dict) -> dict:
    payment["_id"] = str(payment["_id"])
    payment["user"] = str(payment["user"])
    payment["course"] = str(payment["course"])
    return payment

@router.post("/order")
async def create_order(payment: PaymentCreate, current_user: dict = Depends(protect)):
    db = get_db()
    
    # Check if course exists
    course = await db.courses.find_one({"_id": ObjectId(payment.course)})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
        
    # Check if already purchased
    existing = await db.payments.find_one({
        "user": current_user["_id"],
        "course": ObjectId(payment.course),
        "status": "completed"
    })
    if existing:
        raise HTTPException(status_code=400, detail="You have already purchased this course")
        
    client = get_razorpay_client()
    if not client:
        raise HTTPException(status_code=500, detail="Payment gateway not configured")

    # Amount in Paise
    amount_in_paise = int(payment.amount * 100)
    
    # Create order
    try:
        order = client.order.create(dict(
            amount=amount_in_paise,
            currency="INR",
            receipt=f"receipt_{str(current_user['_id'])}_{str(course['_id'])}"[0:40]
        ))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
        
    new_payment = {
        "user": current_user["_id"],
        "course": ObjectId(payment.course),
        "amount": payment.amount,
        "currency": "INR",
        "paymentMethod": "razorpay",
        "razorpayOrderId": order["id"],
        "status": "pending",
        "createdAt": datetime.now(timezone.utc),
        "updatedAt": datetime.now(timezone.utc)
    }
    
    await db.payments.insert_one(new_payment)
    
    return {
        "success": True,
        "order": order
    }

@router.post("/verify")
async def verify_payment(verify_data: PaymentVerify, current_user: dict = Depends(protect)):
    db = get_db()
    key_secret = os.getenv("RAZORPAY_KEY_SECRET")
    
    # Find pending payment
    payment = await db.payments.find_one({
        "user": current_user["_id"],
        "razorpayOrderId": verify_data.razorpay_order_id,
        "status": "pending"
    })
    
    if not payment:
        raise HTTPException(status_code=400, detail="Invalid payment or already verified")

    try:
        # Signature Verification
        text = f"{verify_data.razorpay_order_id}|{verify_data.razorpay_payment_id}"
        generated_signature = hmac.new(
            key_secret.encode('utf-8'),
            text.encode('utf-8'),
            hashlib.sha256
        ).hexdigest()
        
        if generated_signature != verify_data.razorpay_signature:
            # Mark failed
            await db.payments.update_one(
                {"_id": payment["_id"]},
                {"$set": {"status": "failed", "updatedAt": datetime.now(timezone.utc)}}
            )
            raise HTTPException(status_code=400, detail="Payment signature verification failed")

        # Mark completed
        await db.payments.update_one(
            {"_id": payment["_id"]},
            {
                "$set": {
                    "status": "completed",
                    "razorpayPaymentId": verify_data.razorpay_payment_id,
                    "razorpaySignature": verify_data.razorpay_signature,
                    "updatedAt": datetime.now(timezone.utc)
                }
            }
        )
        
        # Enroll student in course
        await db.courses.update_one(
            {"_id": payment["course"]},
            {"$addToSet": {"studentsEnrolled": current_user["_id"]}}
        )

        return {"success": True, "message": "Payment verified and course enrolled"}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Server error during verification: {str(e)}")

@router.get("/status/{courseId}")
async def check_payment_status(courseId: str, current_user: dict = Depends(protect)):
    db = get_db()
    
    payment = await db.payments.find_one({
        "user": current_user["_id"],
        "course": ObjectId(courseId),
        "status": "completed"
    })
    
    return {"success": True, "paid": payment is not None}

@router.get("/my-payments")
async def get_my_payments(current_user: dict = Depends(protect)):
    db = get_db()
    
    pipeline = [
        {"$match": {"user": current_user["_id"]}},
        {"$lookup": {
            "from": "courses",
            "localField": "course",
            "foreignField": "_id",
            "as": "courseDetails"
        }},
        {"$unwind": {"path": "$courseDetails", "preserveNullAndEmptyArrays": True}},
        {"$sort": {"createdAt": -1}}
    ]
    
    payments = await db.payments.aggregate(pipeline).to_list(None)
    
    for payment in payments:
        payment["_id"] = str(payment["_id"])
        payment["user"] = str(payment["user"])
        payment["course"] = str(payment["course"])
        if "courseDetails" in payment:
            payment["courseDetails"]["_id"] = str(payment["courseDetails"]["_id"])
            payment["courseDetails"]["teacher"] = str(payment["courseDetails"].get("teacher"))
    
    return {"success": True, "count": len(payments), "payments": payments}
