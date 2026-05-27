from fastapi import Request
from fastapi.responses import JSONResponse

from app.utils.response_handler import (
    error_response
)


# =====================================================
# GLOBAL EXCEPTION HANDLER
# =====================================================

async def global_exception_handler(
    request: Request,
    exc: Exception
):

    return JSONResponse(
        status_code=500,
        content=error_response(
            message="Internal server error",
            error=str(exc)
        )
    )