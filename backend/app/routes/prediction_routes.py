from fastapi import APIRouter, Depends

from app.controllers.prediction_controller import (
    prediction_controller
)

from app.middleware.auth_middleware import (
    verify_token
)

from app.models.request_models import (
    PredictionRequest
)


# =====================================================
# ROUTER
# =====================================================

router = APIRouter()


# =====================================================
# PROTECTED PREDICTION ROUTE
# =====================================================

@router.post("/predict")

def predict_route(
    data: PredictionRequest,
    user=Depends(verify_token)
):

    result = prediction_controller(
        data.dict()
    )

    return result