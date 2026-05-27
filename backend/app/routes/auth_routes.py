from fastapi import APIRouter

from app.controllers.auth_controller import (
    register_controller,
    login_controller
)

from app.models.request_models import (
    RegisterRequest,
    LoginRequest
)


# =====================================================
# ROUTER
# =====================================================

router = APIRouter()


# =====================================================
# REGISTER ROUTE
# =====================================================

@router.post("/register")

def register_user(data: RegisterRequest):

    return register_controller(
        data.dict()
    )


# =====================================================
# LOGIN ROUTE
# =====================================================

@router.post("/login")

def login_user(data: LoginRequest):

    return login_controller(
        data.dict()
    )