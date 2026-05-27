from datetime import (
    datetime,
    timedelta
)

from jose import jwt
from passlib.context import CryptContext

from app.config.settings import (

    SECRET_KEY,
    ALGORITHM,
    ACCESS_TOKEN_EXPIRE_MINUTES
)


# =========================================================
# PASSWORD HASHING
# =========================================================

pwd_context = CryptContext(

    schemes=["bcrypt"],

    deprecated="auto"
)


# =========================================================
# HASH PASSWORD
# =========================================================

def hash_password(password: str):

    return pwd_context.hash(password)


# =========================================================
# VERIFY PASSWORD
# =========================================================

def verify_password(

    plain_password: str,

    hashed_password: str
):

    return pwd_context.verify(

        plain_password,

        hashed_password
    )


# =========================================================
# CREATE ACCESS TOKEN
# =========================================================

def create_access_token(
    data: dict
):

    to_encode = data.copy()

    expire = datetime.utcnow() + timedelta(

        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({

        "exp": expire
    })

    encoded_jwt = jwt.encode(

        to_encode,

        SECRET_KEY,

        algorithm=ALGORITHM
    )

    return encoded_jwt


# =========================================================
# VERIFY TOKEN
# =========================================================

def verify_token(token: str):

    try:

        payload = jwt.decode(

            token,

            SECRET_KEY,

            algorithms=[ALGORITHM]
        )

        return payload

    except Exception:

        return None


# =========================================================
# ROLE CHECKER
# =========================================================

def check_role(

    user_role: str,

    required_role: str
):

    return user_role == required_role


# =========================================================
# ENTERPRISE SECURITY STATUS
# =========================================================

def security_status():

    return {

        "jwt":
            "ACTIVE",

        "password_hashing":
            "ENABLED",

        "token_expiry":
            ACCESS_TOKEN_EXPIRE_MINUTES,

        "algorithm":
            ALGORITHM,

        "authentication":
            "SECURED"
    }