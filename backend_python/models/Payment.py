from typing import Optional
from pydantic import BaseModel, Field
from bson import ObjectId
from datetime import datetime
from models.User import PyObjectId

class PaymentCreate(BaseModel):
    course: str # Course ID
    amount: float
    method: str = "razorpay"
    transactionId: Optional[str] = None

class PaymentVerify(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str
    courseId: str

class PaymentModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    user: PyObjectId # Reference to User ID
    course: PyObjectId # Reference to Course ID
    amount: float
    currency: str = "INR"
    paymentMethod: str = "razorpay"
    razorpayOrderId: Optional[str] = None
    razorpayPaymentId: Optional[str] = None
    razorpaySignature: Optional[str] = None
    transactionId: Optional[str] = None
    status: str = "pending" # pending, completed, failed, refunded
    createdAt: Optional[datetime] = None
    updatedAt: Optional[datetime] = None

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
