from pymongo import MongoClient

from app.config.settings import settings

from app.utils.logger import logger


# =====================================================
# MONGODB CONNECTION
# =====================================================

try:

    client = MongoClient(

        settings.MONGO_URI
    )

    db = client[
        settings.DATABASE_NAME
    ]

    logger.info(
        "MongoDB Connected Successfully"
    )

except Exception as e:

    logger.error(
        f"MongoDB Connection Error : {str(e)}"
    )