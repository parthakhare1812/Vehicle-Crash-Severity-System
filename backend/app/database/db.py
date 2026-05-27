from pymongo import MongoClient
from app.config.settings import (

    MONGO_URI,
    DATABASE_NAME,

    USERS_COLLECTION,
    PREDICTIONS_COLLECTION,
    VIDEOS_COLLECTION,
    ANALYTICS_COLLECTION,
    ALERTS_COLLECTION,
    VEHICLES_COLLECTION,
    SECURITY_COLLECTION,
    MODULES_COLLECTION
)

import logging


# =========================================================
# LOGGING
# =========================================================

logging.basicConfig(

    level=logging.INFO,

    format="%(asctime)s | %(levelname)s | %(message)s"
)

logger = logging.getLogger(__name__)


# =========================================================
# MONGODB CONNECTION
# =========================================================

try:

    client = MongoClient(

        MONGO_URI
    )

    db = client[DATABASE_NAME]

    logger.info(
        "MongoDB Connected Successfully"
    )

except Exception as e:

    logger.error(
        f"MongoDB Connection Error: {e}"
    )

    raise e


# =========================================================
# COLLECTIONS
# =========================================================

users_collection = db[USERS_COLLECTION]

predictions_collection = db[PREDICTIONS_COLLECTION]

videos_collection = db[VIDEOS_COLLECTION]

analytics_collection = db[ANALYTICS_COLLECTION]

alerts_collection = db[ALERTS_COLLECTION]

vehicles_collection = db[VEHICLES_COLLECTION]

security_collection = db[SECURITY_COLLECTION]

modules_collection = db[MODULES_COLLECTION]


# =========================================================
# CREATE INDEXES
# =========================================================

try:

    users_collection.create_index(
        "email",
        unique=True
    )

    videos_collection.create_index(
        "video_id"
    )

    alerts_collection.create_index(
        "timestamp"
    )

    vehicles_collection.create_index(
        "vehicle_id"
    )

    logger.info(
        "Database Indexes Created"
    )

except Exception as e:

    logger.warning(
        f"Index Creation Warning: {e}"
    )


# =========================================================
# DATABASE HEALTH CHECK
# =========================================================

def database_health():

    try:

        client.admin.command("ping")

        return {

            "status":
                "CONNECTED",

            "database":
                DATABASE_NAME
        }

    except Exception as e:

        return {

            "status":
                "ERROR",

            "message":
                str(e)
        }


# =========================================================
# SYSTEM ANALYTICS STORAGE
# =========================================================

def store_analytics(data: dict):

    try:

        analytics_collection.insert_one(data)

        return True

    except Exception as e:

        logger.error(
            f"Analytics Storage Error: {e}"
        )

        return False


# =========================================================
# STORE ALERT
# =========================================================

def store_alert(data: dict):

    try:

        alerts_collection.insert_one(data)

        return True

    except Exception as e:

        logger.error(
            f"Alert Storage Error: {e}"
        )

        return False


# =========================================================
# STORE VEHICLE DATA
# =========================================================

def store_vehicle_data(data: dict):

    try:

        vehicles_collection.insert_one(data)

        return True

    except Exception as e:

        logger.error(
            f"Vehicle Storage Error: {e}"
        )

        return False


# =========================================================
# STORE VIDEO ANALYTICS
# =========================================================

def store_video_analysis(data: dict):

    try:

        videos_collection.insert_one(data)

        return True

    except Exception as e:

        logger.error(
            f"Video Storage Error: {e}"
        )

        return False


# =========================================================
# STORE SECURITY LOG
# =========================================================

def store_security_log(data: dict):

    try:

        security_collection.insert_one(data)

        return True

    except Exception as e:

        logger.error(
            f"Security Storage Error: {e}"
        )

        return False


# =========================================================
# STORE MODULE STATUS
# =========================================================

def store_module_status(data: dict):

    try:

        modules_collection.insert_one(data)

        return True

    except Exception as e:

        logger.error(
            f"Module Storage Error: {e}"
        )

        return False


# =========================================================
# FETCH ANALYTICS
# =========================================================

def fetch_latest_analytics(limit=10):

    try:

        data = list(

            analytics_collection.find()

            .sort("_id", -1)

            .limit(limit)
        )

        return data

    except Exception as e:

        logger.error(
            f"Analytics Fetch Error: {e}"
        )

        return []


# =========================================================
# FETCH ALERTS
# =========================================================

def fetch_latest_alerts(limit=10):

    try:

        data = list(

            alerts_collection.find()

            .sort("_id", -1)

            .limit(limit)
        )

        return data

    except Exception as e:

        logger.error(
            f"Alert Fetch Error: {e}"
        )

        return []


# =========================================================
# FETCH VEHICLES
# =========================================================

def fetch_latest_vehicles(limit=10):

    try:

        data = list(

            vehicles_collection.find()

            .sort("_id", -1)

            .limit(limit)
        )

        return data

    except Exception as e:

        logger.error(
            f"Vehicle Fetch Error: {e}"
        )

        return []


# =========================================================
# FETCH SECURITY LOGS
# =========================================================

def fetch_security_logs(limit=10):

    try:

        data = list(

            security_collection.find()

            .sort("_id", -1)

            .limit(limit)
        )

        return data

    except Exception as e:

        logger.error(
            f"Security Fetch Error: {e}"
        )

        return []


# =========================================================
# ENTERPRISE DATABASE STATUS
# =========================================================

DATABASE_STATUS = {

    "database":
        "MongoDB Atlas",

    "status":
        "CONNECTED",

    "collections": [

        USERS_COLLECTION,

        PREDICTIONS_COLLECTION,

        VIDEOS_COLLECTION,

        ANALYTICS_COLLECTION,

        ALERTS_COLLECTION,

        VEHICLES_COLLECTION,

        SECURITY_COLLECTION,

        MODULES_COLLECTION
    ]
}