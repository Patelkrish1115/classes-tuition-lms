from fastapi import HTTPException, Depends
from middleware.auth import protect

# Factory function to create a dependency for specific roles
def authorize_roles(*allowed_roles: str):
    def role_checker(current_user: dict = Depends(protect)):
        if current_user.get("role") not in allowed_roles:
            raise HTTPException(status_code=403, detail=f"User role {current_user.get('role')} is not authorized to access this route")
        return current_user
    return role_checker
