import pandas as pd
import joblib
import os
import asyncio

from app.utils.logger import logger

from app.sockets.socket_manager import (
    manager
)

from app.database.db import (
    predictions_collection
)

from app.services.alert_service import (
    create_emergency_alert
)


# =====================================================
# BASE DIRECTORY
# =====================================================

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.dirname(
            os.path.dirname(os.path.abspath(__file__))
        )
    )
)


# =====================================================
# MODEL PATHS
# =====================================================

MODEL_PATH = os.path.join(
    BASE_DIR,
    "ai_engine",
    "models",
    "crash_severity_model.pkl"
)

ENCODER_PATH = os.path.join(
    BASE_DIR,
    "ai_engine",
    "models",
    "label_encoder.pkl"
)


# =====================================================
# LOAD MODEL & LABEL ENCODER
# =====================================================

logger.info("Loading AI Model...")

model = joblib.load(MODEL_PATH)

label_encoder = joblib.load(ENCODER_PATH)

logger.info("AI Model Loaded Successfully")


# =====================================================
# PREDICTION SERVICE
# =====================================================

def predict_severity_service(data):

    try:

        logger.info(
            "Prediction request received"
        )

        # =============================================
        # CONVERT INPUT TO DATAFRAME
        # =============================================

        input_data = pd.DataFrame(
            [data]
        )

        logger.info(
            "Input data converted to DataFrame"
        )

        # =============================================
        # MODEL PREDICTION
        # =============================================

        prediction = model.predict(
            input_data
        )

        prediction = prediction.astype(int)

        logger.info(
            "Raw prediction generated"
        )

        # =============================================
        # DECODE PREDICTION LABEL
        # =============================================

        predicted_label = label_encoder.inverse_transform(
            prediction
        )

        predicted_severity = predicted_label[0]

        logger.info(
            f"Prediction generated : {predicted_severity}"
        )

        # =============================================
        # SAVE PREDICTION TO DATABASE
        # =============================================

        prediction_record = {
            "input_data": data,
            "predicted_severity": predicted_severity
        }

        predictions_collection.insert_one(
            prediction_record
        )

        logger.info(
            "Prediction stored in MongoDB"
        )

        # =============================================
        # EMERGENCY ALERT WORKFLOW
        # =============================================

        create_emergency_alert(
            predicted_severity,
            data
        )

        logger.info(
            "Emergency alert workflow checked"
        )

        # =============================================
        # REALTIME SOCKET BROADCAST
        # =============================================

        asyncio.create_task(
            manager.send_message(
                {
                    "type": "prediction_update",
                    "prediction": predicted_severity
                }
            )
        )

        logger.info(
            "Realtime prediction broadcast sent"
        )

        # =============================================
        # FINAL RESPONSE
        # =============================================

        return {
            "predicted_severity": predicted_severity
        }

    except Exception as e:

        logger.error(
            f"Prediction Service Error : {str(e)}"
        )

        raise Exception(
            f"Prediction Service Error : {str(e)}"
        )