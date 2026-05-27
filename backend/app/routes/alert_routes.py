from fastapi import APIRouter
from datetime import datetime
import random


# =========================================================
# ROUTER
# =========================================================

router = APIRouter()


# =========================================================
# ALERT OVERVIEW
# =========================================================

@router.get("/")
async def alert_overview():

    return {

        "success": True,

        "data": {

            "total_alerts":
                248,

            "critical_alerts":
                18,

            "warning_alerts":
                42,

            "resolved_alerts":
                176,

            "active_alerts":
                30,

            "system_status":
                "ACTIVE",

            "timestamp":
                str(datetime.utcnow())
        }
    }


# =========================================================
# LIVE ALERTS
# =========================================================

@router.get("/live")
async def live_alerts():

    alerts = []

    for i in range(1, 12):

        severity = random.choice([

            "LOW",
            "MEDIUM",
            "HIGH",
            "CRITICAL"
        ])

        alerts.append({

            "alert_id":
                f"ALT-{1000 + i}",

            "title":
                random.choice([

                    "Collision Risk",

                    "Vehicle Overspeed",

                    "Traffic Congestion",

                    "Emergency Vehicle Detected",

                    "Unauthorized Entry",

                    "AI Threat Detection"
                ]),

            "location":
                f"Sector-{i}",

            "severity":
                severity,

            "status":
                random.choice([

                    "ACTIVE",
                    "MONITORING",
                    "RESPONDING"
                ]),

            "risk_score":
                random.randint(20, 100),

            "timestamp":
                str(datetime.utcnow())
        })

    return {

        "success": True,

        "data": alerts
    }


# =========================================================
# CRITICAL ALERTS
# =========================================================

@router.get("/critical")
async def critical_alerts():

    critical = []

    for i in range(1, 6):

        critical.append({

            "alert_id":
                f"CRT-{i}",

            "incident":
                "Major Collision Risk",

            "location":
                f"Critical Zone-{i}",

            "severity":
                "CRITICAL",

            "response_team":
                f"Emergency Unit-{i}",

            "eta":
                f"{random.randint(1, 8)} mins",

            "status":
                "RESPONDING"
        })

    return {

        "success": True,

        "data": critical
    }


# =========================================================
# ALERT ANALYTICS
# =========================================================

@router.get("/analytics")
async def alert_analytics():

    return {

        "success": True,

        "data": {

            "today_alerts":
                random.randint(20, 200),

            "critical_today":
                random.randint(2, 25),

            "resolved_today":
                random.randint(10, 150),

            "average_response_time":
                f"{random.randint(1, 10)} mins",

            "false_positives":
                random.randint(0, 5),

            "ai_accuracy":
                98.6
        }
    }


# =========================================================
# EMERGENCY RESPONSE
# =========================================================

@router.get("/response")
async def emergency_response():

    responses = []

    for i in range(1, 8):

        responses.append({

            "team_id":
                f"ER-{i}",

            "team":
                random.choice([

                    "Ambulance",

                    "Police",

                    "Fire Rescue"
                ]),

            "location":
                f"Sector-{i}",

            "status":
                random.choice([

                    "DEPLOYED",

                    "READY",

                    "RESPONDING"
                ]),

            "response_time":
                f"{random.randint(1, 10)} mins"
        })

    return {

        "success": True,

        "data": responses
    }


# =========================================================
# ALERT HEATMAP
# =========================================================

@router.get("/heatmap")
async def alert_heatmap():

    heatmap = []

    for i in range(20):

        heatmap.append({

            "id":
                i,

            "x":
                random.randint(10, 90),

            "y":
                random.randint(10, 90),

            "intensity":
                random.randint(20, 100),

            "severity":
                random.choice([

                    "LOW",
                    "MEDIUM",
                    "HIGH",
                    "CRITICAL"
                ])
        })

    return {

        "success": True,

        "data": heatmap
    }


# =========================================================
# ALERT HISTORY
# =========================================================

@router.get("/history")
async def alert_history():

    history = []

    for i in range(1, 15):

        history.append({

            "id":
                i,

            "incident":
                random.choice([

                    "Traffic Alert",

                    "Collision Risk",

                    "Emergency Alert",

                    "Suspicious Activity"
                ]),

            "location":
                f"Zone-{i}",

            "status":
                random.choice([

                    "RESOLVED",
                    "CLOSED",
                    "MONITORED"
                ]),

            "timestamp":
                str(datetime.utcnow())
        })

    return {

        "success": True,

        "data": history
    }


# =========================================================
# SIREN SYSTEM
# =========================================================

@router.get("/siren")
async def siren_status():

    return {

        "success": True,

        "data": {

            "siren_system":
                "ACTIVE",

            "connected_units":
                random.randint(5, 20),

            "last_activation":
                str(datetime.utcnow()),

            "emergency_mode":
                False,

            "broadcast_status":
                "READY"
        }
    }


# =========================================================
# NOTIFICATION CENTER
# =========================================================

@router.get("/notifications")
async def notifications():

    notifications = []

    for i in range(1, 10):

        notifications.append({

            "id":
                i,

            "message":
                random.choice([

                    "AI detected traffic anomaly",

                    "Emergency team deployed",

                    "High-risk vehicle detected",

                    "Realtime surveillance active"
                ]),

            "priority":
                random.choice([

                    "LOW",
                    "MEDIUM",
                    "HIGH"
                ]),

            "timestamp":
                str(datetime.utcnow())
        })

    return {

        "success": True,

        "data": notifications
    }
