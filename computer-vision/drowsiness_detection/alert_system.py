from backend_api import (
    send_accident_alert
)


# =====================================================
# TRIGGER FATIGUE ALERT
# =====================================================

def trigger_fatigue_alert():

    print("\n===================================")
    print("FATIGUE ALERT TRIGGERED")
    print("===================================\n")

    # =============================================
    # SEND TO BACKEND
    # =============================================

    send_accident_alert(
        "Driver Fatigue"
    )