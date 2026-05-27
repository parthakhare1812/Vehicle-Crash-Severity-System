from app.database.db import (
    alerts_collection
)

from app.utils.logger import logger

from app.sockets.socket_manager import (
    manager
)

import asyncio


# =====================================================
# CREATE EMERGENCY ALERT
# =====================================================

def create_emergency_alert(
    severity,
    input_data
):

    try:

        # =============================================
        # ALERT CONDITIONS
        # =============================================

        emergency_levels = [
            "Fatal injury",
            "Serious Injury"
        ]

        if severity not in emergency_levels:

            return

        # =============================================
        # CREATE ALERT OBJECT
        # =============================================

        alert_data = {
            "alert_type": "Emergency Crash Alert",
            "severity": severity,
            "status": "ACTIVE",
            "input_data": input_data
        }

        # =============================================
        # SAVE ALERT
        # =============================================

        alerts_collection.insert_one(
            alert_data
        )

        logger.warning(
            f"Emergency alert triggered : {severity}"
        )

        # =============================================
        # REALTIME ALERT BROADCAST
        # =============================================

        asyncio.create_task(
            manager.send_message(
                {
                    "type": "emergency_alert",
                    "severity": severity,
                    "message": "Emergency crash detected"
                }
            )
        )

        logger.info(
            "Realtime emergency alert broadcast sent"
        )

    except Exception as e:

        logger.error(
            f"Alert Service Error : {str(e)}"
        )