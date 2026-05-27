import random
from datetime import datetime


# =========================================================
# AI ANALYTICS
# =========================================================

def generate_ai_analytics():

    return {

        "ai_accuracy":
            round(random.uniform(95, 99), 2),

        "active_cameras":
            random.randint(5, 30),

        "high_risk_vehicles":
            random.randint(1, 20),

        "realtime_alerts":
            random.randint(0, 15),

        "frames_processed":
            random.randint(10000, 900000),

        "system_health":
            "OPTIMAL",

        "timestamp":
            str(datetime.utcnow())
    }


# =========================================================
# HEATMAP ANALYTICS
# =========================================================

def generate_heatmap():

    points = []

    for i in range(20):

        points.append({

            "x":
                random.randint(0, 100),

            "y":
                random.randint(0, 100),

            "intensity":
                random.randint(20, 100)
        })

    return points


# =========================================================
# PREDICTIVE AI
# =========================================================

def predictive_analysis():

    return [

        {

            "zone":
                "Sector 7",

            "prediction":
                "High Accident Probability",

            "risk":
                91
        },

        {

            "zone":
                "Tunnel Area",

            "prediction":
                "Traffic Congestion Expected",

            "risk":
                74
        }
    ]