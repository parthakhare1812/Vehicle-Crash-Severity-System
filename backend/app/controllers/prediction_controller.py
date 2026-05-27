from app.services.prediction_service import (
    predict_severity_service
)

from app.utils.response_handler import (
    success_response,
    error_response
)


# =====================================================
# CONTROLLER
# =====================================================

def prediction_controller(data):

    try:

        result = predict_severity_service(data)

        return success_response(
            message="Prediction generated successfully",
            data=result
        )

    except Exception as e:

        return error_response(
            message="Prediction failed",
            error=str(e)
        )