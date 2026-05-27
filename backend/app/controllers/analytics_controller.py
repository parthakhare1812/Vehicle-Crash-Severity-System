from app.services.analytics_service import (
    get_dashboard_analytics
)

from app.utils.response_handler import (
    success_response,
    error_response
)


# =====================================================
# ANALYTICS CONTROLLER
# =====================================================

def analytics_controller():

    try:

        result = get_dashboard_analytics()

        return success_response(
            message="Analytics fetched successfully",
            data=result
        )

    except Exception as e:

        return error_response(
            message="Analytics fetch failed",
            error=str(e)
        )