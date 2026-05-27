from app.database.mongo import db

from datetime import datetime


incident_collection = db["incidents"]


# =====================================================
# CREATE INCIDENT
# =====================================================

async def create_incident(data: dict):

    data["timestamp"] = datetime.utcnow()

    result = incident_collection.insert_one(
        data
    )

    return str(result.inserted_id)


# =====================================================
# GET TOTAL INCIDENTS
# =====================================================

async def get_total_incidents():

    return incident_collection.count_documents({})


# =====================================================
# GET ACTIVE ALERTS
# =====================================================

async def get_active_alerts():

    return incident_collection.count_documents({

        "severity": {

            "$in": [

                "CRITICAL",
                "WARNING"
            ]
        }
    })


# =====================================================
# GET INCIDENTS
# =====================================================

async def get_all_incidents():

    incidents = list(

        incident_collection.find().sort(

            "timestamp",

            -1
        )
    )

    for incident in incidents:

        incident["_id"] = str(
            incident["_id"]
        )

    return incidents