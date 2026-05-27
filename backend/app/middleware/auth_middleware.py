from fastapi import (

    Request,
    HTTPException,
    Depends
)

from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials
)

from jose import (
    jwt,
    JWTError
)

from app.config.settings import (

    SECRET_KEY,
    ALGORITHM
)


# =========================================================
# SECURITY SCHEME
# =========================================================

security = HTTPBearer()


# =========================================================
# VERIFY TOKEN
# =========================================================

def verify_token(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):

    try:

        token = credentials.credentials

        payload = jwt.decode(

            token,

            SECRET_KEY,

            algorithms=[ALGORITHM]
        )

        return payload

    except JWTError:

        raise HTTPException(

            status_code=401,

            detail="Invalid or expired token"
        )


# =========================================================
# OPTIONAL MIDDLEWARE VERSION
# =========================================================

async def verify_token_middleware(
    request: Request
):

    auth_header = request.headers.get(
        "Authorization"
    )

    if not auth_header:

        raise HTTPException(

            status_code=401,

            detail="Authorization token missing"
        )

    try:

        token = auth_header.split(" ")[1]

        payload = jwt.decode(

            token,

            SECRET_KEY,

            algorithms=[ALGORITHM]
        )

        request.state.user = payload

        return payload

    except JWTError:

        raise HTTPException(

            status_code=401,

            detail="Invalid token"
        )