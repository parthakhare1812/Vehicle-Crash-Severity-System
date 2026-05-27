from app.database.db import users_collection

from app.services.auth_service import (
    hash_password,
    verify_password,
    create_access_token
)

from app.utils.response_handler import (
    success_response,
    error_response
)

from app.utils.logger import logger


# =====================================================
# REGISTER USER CONTROLLER
# =====================================================

def register_controller(data):

    try:

        logger.info(
            f"Registration attempt : {data['email']}"
        )

        # =============================================
        # CHECK EXISTING USER
        # =============================================

        existing_user = users_collection.find_one(
            {"email": data["email"]}
        )

        if existing_user:

            logger.warning(
                f"User already exists : {data['email']}"
            )

            return error_response(
                message="User already exists"
            )

        # =============================================
        # HASH PASSWORD
        # =============================================

        hashed_password = hash_password(
            data["password"]
        )

        # =============================================
        # CREATE USER OBJECT
        # =============================================

        user_data = {
            "name": data["name"],
            "email": data["email"],
            "password": hashed_password
        }

        # =============================================
        # INSERT USER
        # =============================================

        users_collection.insert_one(
            user_data
        )

        logger.info(
            f"New user registered : {data['email']}"
        )

        # =============================================
        # SUCCESS RESPONSE
        # =============================================

        return success_response(
            message="User registered successfully"
        )

    except Exception as e:

        logger.error(
            f"Registration Error : {str(e)}"
        )

        return error_response(
            message="Registration failed",
            error=str(e)
        )


# =====================================================
# LOGIN USER CONTROLLER
# =====================================================

def login_controller(data):

    try:

        logger.info(
            f"Login attempt : {data['email']}"
        )

        # =============================================
        # FIND USER
        # =============================================

        user = users_collection.find_one(
            {"email": data["email"]}
        )

        if not user:

            logger.warning(
                f"Invalid email login attempt : {data['email']}"
            )

            return error_response(
                message="Invalid email"
            )

        # =============================================
        # VERIFY PASSWORD
        # =============================================

        valid_password = verify_password(
            data["password"],
            user["password"]
        )

        if not valid_password:

            logger.warning(
                f"Invalid password attempt : {data['email']}"
            )

            return error_response(
                message="Invalid password"
            )

        # =============================================
        # CREATE JWT TOKEN
        # =============================================

        token = create_access_token(
            {
                "email": user["email"]
            }
        )

        logger.info(
            f"User login successful : {user['email']}"
        )

        # =============================================
        # SUCCESS RESPONSE
        # =============================================

        return success_response(
            message="Login successful",
            data={
                "token": token,
                "email": user["email"],
                "name": user["name"]
            }
        )

    except Exception as e:

        logger.error(
            f"Login Error : {str(e)}"
        )

        return error_response(
            message="Login failed",
            error=str(e)
        )