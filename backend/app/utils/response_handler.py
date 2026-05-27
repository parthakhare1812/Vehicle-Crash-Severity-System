# =====================================================
# SUCCESS RESPONSE
# =====================================================

def success_response(
    message="Success",
    data=None
):

    return {
        "success": True,
        "message": message,
        "data": data
    }


# =====================================================
# ERROR RESPONSE
# =====================================================

def error_response(
    message="Something went wrong",
    error=None
):

    return {
        "success": False,
        "message": message,
        "error": error
    }