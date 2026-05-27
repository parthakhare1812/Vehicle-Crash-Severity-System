from fastapi import (
    FastAPI,
    WebSocket,
    WebSocketDisconnect
)

from fastapi.middleware.cors import (
    CORSMiddleware
)

from fastapi.staticfiles import (
    StaticFiles
)

from fastapi.responses import (
    StreamingResponse,
    JSONResponse
)

from contextlib import asynccontextmanager

import asyncio
import json
import logging
import os
from datetime import datetime


# =========================================================
# ROUTES
# =========================================================

from app.routes.auth_routes import (
    router as auth_router
)

from app.routes.prediction_routes import (
    router as prediction_router
)

from app.routes.upload_routes import (
    router as upload_router
)

from app.routes.analytics_routes import (
    router as analytics_router
)

from app.routes.module_routes import (
    router as module_router
)

from app.routes.security_routes import (
    router as security_router
)

from app.routes.vehicle_routes import (
    router as vehicle_router
)

from app.routes.alert_routes import (
    router as alert_router
)


# =========================================================
# WEBSOCKET MANAGER
# =========================================================

from app.websocket.socket_manager import (
    manager
)


# =========================================================
# SERVICES
# =========================================================

from app.services.camera_stream import (
    generate_frames
)

from app.services.analytics_service import (

    generate_ai_analytics,
    predictive_analysis
)


# =========================================================
# DATABASE
# =========================================================

from app.database.db import (

    db,

    users_collection,

    predictions_collection,

    videos_collection,

    alerts_collection,

    vehicles_collection,

    security_collection,

    modules_collection,

    database_health
)


# =========================================================
# SETTINGS
# =========================================================

from app.config.settings import (

    PROJECT_NAME,
    VERSION,

    UPLOAD_FOLDER,
    PROCESSED_FOLDER,
    THUMBNAIL_FOLDER,
    REPORTS_FOLDER,
    TEMP_FOLDER
)


# =========================================================
# LOGGING
# =========================================================

logging.basicConfig(

    level=logging.INFO,

    format="%(asctime)s | %(levelname)s | %(message)s"
)

logger = logging.getLogger(__name__)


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
# HEARTBEAT SYSTEM
# =========================================================

async def heartbeat_system():

    while True:

        try:

            payload = {

                "type":
                    "heartbeat",

                "status":
                    "ACTIVE",

                "ai_engine":
                    "RUNNING",

                "database":
                    "CONNECTED",

                "websocket":
                    "LIVE",

                "timestamp":
                    str(datetime.utcnow())
            }

            await manager.broadcast(
                payload
            )

            await asyncio.sleep(10)

        except Exception as e:

            logger.error(
                f"Heartbeat Error: {e}"
            )

            await asyncio.sleep(5)


# =========================================================
# AI INCIDENT GENERATOR
# =========================================================

async def realtime_incident_generator():

    while True:

        try:

            payload = {

                "type":
                    "vehicle_alert",

                "vehicle_id":
                    f"VH-{datetime.utcnow().second}",

                "risk_score":
                    70 +

                    (datetime.utcnow().second % 30),

                "location":
                    "Realtime Smart Zone",

                "severity":
                    "HIGH",

                "status":
                    "ACTIVE",

                "timestamp":
                    str(datetime.utcnow())
            }

            await manager.broadcast(
                payload
            )

            await asyncio.sleep(15)

        except Exception as e:

            logger.error(
                f"Incident Generator Error: {e}"
            )

            await asyncio.sleep(5)


# =========================================================
# EMERGENCY ALERT SYSTEM
# =========================================================

async def emergency_alert_system():

    while True:

        try:

            payload = {

                "type":
                    "emergency_alert",

                "message":
                    "AI detected emergency risk",

                "severity":
                    "CRITICAL",

                "location":
                    "Highway Sector 7",

                "timestamp":
                    str(datetime.utcnow())
            }

            await manager.broadcast(
                payload
            )

            await asyncio.sleep(45)

        except Exception as e:

            logger.error(
                f"Emergency Alert Error: {e}"
            )

            await asyncio.sleep(5)


# =========================================================
# LIFESPAN
# =========================================================

@asynccontextmanager
async def lifespan(app: FastAPI):

    logger.info("====================================")
    logger.info("SMART ROAD SAFETY AI PLATFORM")
    logger.info("Enterprise Backend Started")
    logger.info("Realtime Surveillance Active")
    logger.info("AI Detection Engine Running")
    logger.info("MongoDB Connected")
    logger.info("WebSocket Active")
    logger.info("====================================")

    asyncio.create_task(
        heartbeat_system()
    )

    asyncio.create_task(
        realtime_incident_generator()
    )

    asyncio.create_task(
        emergency_alert_system()
    )

    yield

    logger.info(
        "AI Platform Shutdown"
    )


# =========================================================
# FASTAPI APP
# =========================================================

app = FastAPI(

    title=PROJECT_NAME,

    version=VERSION,

    description="""
    Enterprise AI Transportation
    Monitoring Platform
    """,

    lifespan=lifespan
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]
)


# =========================================================
# STATIC FILES
# =========================================================

app.mount(

    "/uploads",

    StaticFiles(directory=UPLOAD_FOLDER),

    name="uploads"
)

app.mount(

    "/processed_videos",

    StaticFiles(directory=PROCESSED_FOLDER),

    name="processed_videos"
)

app.mount(

    "/thumbnails",

    StaticFiles(directory=THUMBNAIL_FOLDER),

    name="thumbnails"
)

app.mount(

    "/reports",

    StaticFiles(directory=REPORTS_FOLDER),

    name="reports"
)


# =========================================================
# ROOT
# =========================================================

@app.get("/")
async def root():

    return {

        "success": True,

        "project":
            PROJECT_NAME,

        "version":
            VERSION,

        "status":
            "ACTIVE",

        "backend":
            "RUNNING",

        "database":
            "CONNECTED",

        "ai_engine":
            "RUNNING",

        "websocket":
            "LIVE",

        "modules": [

            "AI Surveillance",

            "Realtime Monitoring",

            "Vehicle Tracking",

            "Emergency Alerts",

            "Analytics Engine",

            "MongoDB Analytics",

            "WebSocket System",

            "Security Dashboard"
        ]
    }


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/health")
async def health():

    return {

        "success": True,

        "server":
            "RUNNING",

        "database":
            database_health(),

        "timestamp":
            str(datetime.utcnow())
    }


# =========================================================
# SYSTEM OVERVIEW
# =========================================================

@app.get("/system-overview")
async def system_overview():

    return {

        "success": True,

        "data": {

            "users":
                users_collection.count_documents({}),

            "videos":
                videos_collection.count_documents({}),

            "alerts":
                alerts_collection.count_documents({}),

            "vehicles":
                vehicles_collection.count_documents({}),

            "predictions":
                predictions_collection.count_documents({}),

            "security_logs":
                security_collection.count_documents({}),

            "modules":
                modules_collection.count_documents({})
        }
    }


# =========================================================
# AI ANALYTICS
# =========================================================

@app.get("/ai-analytics")
async def ai_analytics():

    return {

        "success": True,

        "data":
            generate_ai_analytics()
    }


# =========================================================
# PREDICTIVE ANALYTICS
# =========================================================

@app.get("/predictive-ai")
async def predictive_ai():

    return {

        "success": True,

        "data":
            predictive_analysis()
    }


# =========================================================
# LIVE CAMERA FEED
# =========================================================

@app.get("/video-feed")
async def video_feed():

    return StreamingResponse(

        generate_frames(),

        media_type=
            "multipart/x-mixed-replace; boundary=frame"
    )


# =========================================================
# TEST EMERGENCY ALERT
# =========================================================

@app.post("/trigger-emergency")
async def trigger_emergency():

    payload = {

        "type":
            "emergency_alert",

        "message":
            "Manual Emergency Triggered",

        "severity":
            "CRITICAL",

        "location":
            "Emergency Zone",

        "timestamp":
            str(datetime.utcnow())
    }

    await manager.broadcast(
        payload
    )

    return {

        "success": True,

        "message":
            "Emergency Broadcast Sent"
    }


# =========================================================
# TEST VEHICLE ALERT
# =========================================================

@app.post("/trigger-vehicle-alert")
async def trigger_vehicle_alert():

    payload = {

        "type":
            "vehicle_alert",

        "vehicle_id":
            "VH-8892",

        "risk_score":
            92,

        "severity":
            "HIGH",

        "location":
            "Bridge Monitoring",

        "timestamp":
            str(datetime.utcnow())
    }

    await manager.broadcast(
        payload
    )

    return {

        "success": True,

        "message":
            "Vehicle Alert Triggered"
    }


# =========================================================
# WEBSOCKET
# =========================================================

@app.websocket("/ws")
async def websocket_endpoint(
    websocket: WebSocket
):

    await manager.connect(
        websocket
    )

    try:

        while True:

            data = await websocket.receive_text()

            payload = {

                "type":
                    "message",

                "message":
                    data,

                "timestamp":
                    str(datetime.utcnow())
            }

            await manager.broadcast(
                payload
            )

    except WebSocketDisconnect:

        manager.disconnect(
            websocket
        )

    except Exception as e:

        logger.error(
            f"WebSocket Error: {e}"
        )

        manager.disconnect(
            websocket
        )


# =========================================================
# ROUTERS
# =========================================================

app.include_router(

    auth_router,

    prefix="/api/auth",

    tags=["Authentication"]
)

app.include_router(

    prediction_router,

    prefix="/api/predictions",

    tags=["Predictions"]
)

app.include_router(

    upload_router,

    prefix="/api/upload",

    tags=["Upload"]
)

app.include_router(

    analytics_router,

    prefix="/api/analytics",

    tags=["Analytics"]
)

app.include_router(

    module_router,

    prefix="/api/modules",

    tags=["Modules"]
)

app.include_router(

    security_router,

    prefix="/api/security",

    tags=["Security"]
)

app.include_router(

    vehicle_router,

    prefix="/api/vehicles",

    tags=["Vehicles"]
)

app.include_router(

    alert_router,

    prefix="/api/alerts",

    tags=["Alerts"]
)


# =========================================================
# GLOBAL ERROR HANDLER
# =========================================================

@app.exception_handler(Exception)
async def global_exception_handler(
    request,
    exc
):

    logger.error(
        f"Global Error: {exc}"
    )

    return JSONResponse(

        status_code=500,

        content={

            "success": False,

            "message":
                "Internal Server Error",

            "error":
                str(exc)
        }
    )


# =========================================================
# START SERVER
# =========================================================

if __name__ == "__main__":

    import uvicorn

    uvicorn.run(

        "main:app",

        host="0.0.0.0",

        port=8000,

        reload=True
    )