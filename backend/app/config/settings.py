import os
from dotenv import load_dotenv


# =========================================================
# LOAD ENV
# =========================================================

load_dotenv()


# =========================================================
# PROJECT INFO
# =========================================================

PROJECT_NAME = "Smart Road Safety AI"

VERSION = "10.0.0"

API_V1_STR = "/api"


# =========================================================
# SERVER
# =========================================================

HOST = "0.0.0.0"

PORT = 8000

DEBUG = True


# =========================================================
# SECURITY
# =========================================================

SECRET_KEY = os.getenv(

    "SECRET_KEY",

    "SUPER_SECRET_AI_KEY"
)

ALGORITHM = "HS256"

ACCESS_TOKEN_EXPIRE_MINUTES = 1440


# =========================================================
# DATABASE
# =========================================================

MONGO_URI = os.getenv(

    "MONGO_URI",

    "mongodb://localhost:27017"
)

DATABASE_NAME = os.getenv(

    "DATABASE_NAME",

    "smart_road_safety_ai"
)


# =========================================================
# COLLECTIONS
# =========================================================

USERS_COLLECTION = "users"

PREDICTIONS_COLLECTION = "predictions"

VIDEOS_COLLECTION = "videos"

ANALYTICS_COLLECTION = "analytics"

ALERTS_COLLECTION = "alerts"

VEHICLES_COLLECTION = "vehicles"

SECURITY_COLLECTION = "security"

MODULES_COLLECTION = "modules"


# =========================================================
# AI MODEL SETTINGS
# =========================================================

MODEL_NAME = "RoadSafetyAI"

MODEL_VERSION = "v1.0"

AI_CONFIDENCE_THRESHOLD = 0.65

MAX_DETECTION_OBJECTS = 100

FRAME_PROCESS_SIZE = (640, 480)

ENABLE_GPU = False


# =========================================================
# VIDEO SETTINGS
# =========================================================

UPLOAD_FOLDER = "uploads"

PROCESSED_FOLDER = "processed_videos"

THUMBNAIL_FOLDER = "thumbnails"

REPORTS_FOLDER = "reports"

TEMP_FOLDER = "temp"

MAX_VIDEO_SIZE_MB = 500

SUPPORTED_VIDEO_FORMATS = [

    ".mp4",

    ".avi",

    ".mov",

    ".mkv"
]


# =========================================================
# CAMERA STREAM SETTINGS
# =========================================================

CAMERA_INDEX = 0

STREAM_WIDTH = 1280

STREAM_HEIGHT = 720

STREAM_FPS = 30

ENABLE_REALTIME_AI = True


# =========================================================
# WEBSOCKET SETTINGS
# =========================================================

WEBSOCKET_HEARTBEAT_INTERVAL = 10

MAX_WEBSOCKET_CONNECTIONS = 1000


# =========================================================
# ENTERPRISE FEATURES
# =========================================================

ENABLE_HEATMAP_ANALYTICS = True

ENABLE_REALTIME_ALERTS = True

ENABLE_PREDICTIVE_ANALYTICS = True

ENABLE_GPS_TRACKING = True

ENABLE_SECURITY_MONITORING = True

ENABLE_MULTI_CAMERA_GRID = True

ENABLE_AI_VOICE_ALERTS = True


# =========================================================
# SECURITY SETTINGS
# =========================================================

ENABLE_FIREWALL = True

ENABLE_RATE_LIMIT = True

MAX_REQUESTS_PER_MINUTE = 120

ENABLE_THREAT_DETECTION = True

ENABLE_JWT_AUTH = True


# =========================================================
# CLOUD SETTINGS
# =========================================================

CLOUD_STORAGE_ENABLED = False

AWS_ACCESS_KEY = os.getenv(

    "AWS_ACCESS_KEY",

    ""
)

AWS_SECRET_KEY = os.getenv(

    "AWS_SECRET_KEY",

    ""
)

AWS_BUCKET_NAME = os.getenv(

    "AWS_BUCKET_NAME",

    ""
)


# =========================================================
# ANALYTICS SETTINGS
# =========================================================

ENABLE_ANALYTICS_ENGINE = True

ANALYTICS_REFRESH_INTERVAL = 5

STORE_REALTIME_METRICS = True


# =========================================================
# ALERT SETTINGS
# =========================================================

CRITICAL_RISK_THRESHOLD = 80

WARNING_RISK_THRESHOLD = 60

LOW_RISK_THRESHOLD = 30

ENABLE_SIREN_SYSTEM = True

ENABLE_EMAIL_ALERTS = False


# =========================================================
# FRONTEND SETTINGS
# =========================================================

FRONTEND_URL = os.getenv(

    "FRONTEND_URL",

    "http://localhost:5173"
)


# =========================================================
# LOGGING
# =========================================================

LOG_LEVEL = "INFO"

LOG_FILE = "logs/system.log"


# =========================================================
# CREATE DIRECTORIES
# =========================================================

DIRECTORIES = [

    UPLOAD_FOLDER,

    PROCESSED_FOLDER,

    THUMBNAIL_FOLDER,

    REPORTS_FOLDER,

    TEMP_FOLDER,

    "logs",

    "models"
]

for directory in DIRECTORIES:

    os.makedirs(

        directory,

        exist_ok=True
    )


# =========================================================
# SYSTEM STATUS
# =========================================================

SYSTEM_STATUS = {

    "backend":
        "ACTIVE",

    "database":
        "CONNECTED",

    "ai_engine":
        "RUNNING",

    "websocket":
        "LIVE",

    "security":
        "ENABLED"
}