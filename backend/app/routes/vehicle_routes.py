from fastapi import APIRouter
from datetime import datetime
import random


# =========================================================
# ROUTER
# =========================================================

router = APIRouter()


# =========================================================
# VEHICLE OVERVIEW
# =========================================================

@router.get("/")
async def vehicle_overview():

    return {

        "success": True,

        "data": {

            "total_vehicles":
                1284,

            "active_vehicles":
                1172,

            "high_risk_vehicles":
                42,

            "average_speed":
                68,

            "tracking_status":
                "ACTIVE",

            "server_time":
                str(datetime.utcnow())
        }
    }


# =========================================================
# LIVE VEHICLES
# =========================================================

@router.get("/live")
async def live_vehicles():

    vehicles = []

    for i in range(1, 15):

        risk = random.randint(10, 100)

        status = "SAFE"

        if risk > 60:
            status = "WARNING"

        if risk > 80:
            status = "CRITICAL"

        vehicles.append({

            "vehicle_id":
                f"VH-{1000 + i}",

            "driver":
                f"Driver-{i}",

            "location":
                f"Sector-{i}",

            "speed":
                random.randint(20, 140),

            "risk_score":
                risk,

            "status":
                status,

            "fuel_level":
                random.randint(20, 100),

            "camera_status":
                "LIVE",

            "tracking":
                True
        })

    return {

        "success": True,

        "data": vehicles
    }


# =========================================================
# VEHICLE TRACKING
# =========================================================

@router.get("/tracking")
async def vehicle_tracking():

    tracking_data = []

    for i in range(1, 10):

        tracking_data.append({

            "vehicle_id":
                f"VH-{i}",

            "latitude":
                round(random.uniform(22.0, 24.0), 6),

            "longitude":
                round(random.uniform(76.0, 78.0), 6),

            "speed":
                random.randint(20, 120),

            "direction":
                random.choice([

                    "NORTH",
                    "SOUTH",
                    "EAST",
                    "WEST"
                ]),

            "status":
                "MOVING"
        })

    return {

        "success": True,

        "data": tracking_data
    }


# =========================================================
# HIGH RISK VEHICLES
# =========================================================

@router.get("/high-risk")
async def high_risk_vehicles():

    vehicles = []

    for i in range(1, 6):

        vehicles.append({

            "vehicle_id":
                f"HR-{i}",

            "risk_score":
                random.randint(80, 100),

            "speed":
                random.randint(90, 160),

            "location":
                f"Critical Zone-{i}",

            "status":
                "CRITICAL",

            "alert":
                "Immediate Attention Required"
        })

    return {

        "success": True,

        "data": vehicles
    }


# =========================================================
# VEHICLE ANALYTICS
# =========================================================

@router.get("/analytics")
async def vehicle_analytics():

    return {

        "success": True,

        "data": {

            "vehicles_today":
                random.randint(1000, 5000),

            "average_speed":
                random.randint(40, 100),

            "high_risk_detected":
                random.randint(10, 50),

            "emergency_alerts":
                random.randint(0, 15),

            "ai_accuracy":
                98.4,

            "traffic_density":
                random.randint(20, 95)
        }
    }


# =========================================================
# GPS HEATMAP
# =========================================================

@router.get("/heatmap")
async def vehicle_heatmap():

    points = []

    for i in range(20):

        points.append({

            "id":
                i,

            "latitude":
                round(random.uniform(22.0, 24.0), 6),

            "longitude":
                round(random.uniform(76.0, 78.0), 6),

            "intensity":
                random.randint(20, 100)
        })

    return {

        "success": True,

        "data": points
    }


# =========================================================
# FLEET STATUS
# =========================================================

@router.get("/fleet")
async def fleet_status():

    fleets = [

        {
            "fleet": "Emergency Fleet",
            "vehicles": 24,
            "status": "ACTIVE"
        },

        {
            "fleet": "Public Transport",
            "vehicles": 84,
            "status": "RUNNING"
        },

        {
            "fleet": "Highway Patrol",
            "vehicles": 18,
            "status": "READY"
        },

        {
            "fleet": "Logistics Fleet",
            "vehicles": 42,
            "status": "ACTIVE"
        }
    ]

    return {

        "success": True,

        "data": fleets
    }


# =========================================================
# EMERGENCY VEHICLES
# =========================================================

@router.get("/emergency")
async def emergency_vehicles():

    emergency_units = []

    for i in range(1, 6):

        emergency_units.append({

            "unit_id":
                f"ER-{i}",

            "type":
                random.choice([

                    "AMBULANCE",
                    "POLICE",
                    "FIRE"
                ]),

            "location":
                f"Emergency Zone-{i}",

            "status":
                "DEPLOYED",

            "response_time":
                f"{random.randint(1, 10)} mins"
        })

    return {

        "success": True,

        "data": emergency_units
    }


# =========================================================
# VEHICLE PERFORMANCE
# =========================================================

@router.get("/performance")
async def vehicle_performance():

    return {

        "success": True,

        "data": {

            "tracking_accuracy":
                99.2,

            "camera_uptime":
                "99.8%",

            "average_latency":
                f"{random.randint(10, 50)} ms",

            "ai_detections":
                random.randint(1000, 8000),

            "active_streams":
                random.randint(10, 50)
        }
    }
