import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

import routes.auth as auth_routes
import routes.courses as course_routes
import routes.videos as video_routes
import routes.payments as payment_routes
import routes.admin as admin_routes
import routes.announcements as announcement_routes

# Load env variables
load_dotenv()

app = FastAPI(
    title="Tuition LMS API - Python FastAPI Edition",
    description="Scalable, asynchronous backend API built with Python, FastAPI, and Motor.",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Update this to your Vercel URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root route
@app.get("/")
async def root():
    return {"message": "Welcome to Classes Tuition LMS API (FastAPI Powered)"}

# Define app routers (analogous to Express app.use)
app.include_router(auth_routes.router, prefix="/api/auth", tags=["auth"])
app.include_router(course_routes.router, prefix="/api/courses", tags=["courses"])
app.include_router(video_routes.router, prefix="/api/videos", tags=["videos"])
app.include_router(payment_routes.router, prefix="/api/payments", tags=["payments"])
app.include_router(admin_routes.router, prefix="/api/admin", tags=["admin"])
app.include_router(announcement_routes.router, prefix="/api/announcements", tags=["announcements"])

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 5000))
    # Run the server with auto-reload disabled for production, but active for dev purposes normally (ignored here for raw script execution)
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
