from fastapi import (
    APIRouter,
    UploadFile,
    File,
    BackgroundTasks
)

from fastapi.responses import JSONResponse

from datetime import datetime

import os
import shutil
import uuid

from app.services.video_processor import process_video

try:
    from app.database.db import (
        videos_collection
    )
except:
    videos_collection = None


router = APIRouter()


# =========================================================
# FOLDERS
# =========================================================

UPLOAD_FOLDER = "uploads"

PROCESSED_FOLDER = "processed_videos"

THUMBNAIL_FOLDER = "thumbnails"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

os.makedirs(
    PROCESSED_FOLDER,
    exist_ok=True
)

os.makedirs(
    THUMBNAIL_FOLDER,
    exist_ok=True
)


# =========================================================
# AI VIDEO PROCESSING TASK
# =========================================================

def process_uploaded_video(
    upload_path,
    video_id
):

    try:

        result = process_video(
            upload_path
        )

        if videos_collection:

            videos_collection.update_one(

                {
                    "video_id": video_id
                },

                {
                    "$set": {

                        "status":
                            "COMPLETED",

                        "processed_video":
                            result["processed_video"],

                        "frames_processed":
                            result["frames_processed"],

                        "average_risk_score":
                            result["average_risk_score"],

                        "completed_at":
                            str(datetime.utcnow())
                    }
                }
            )

    except Exception as e:

        if videos_collection:

            videos_collection.update_one(

                {
                    "video_id": video_id
                },

                {
                    "$set": {

                        "status":
                            "FAILED",

                        "error":
                            str(e)
                    }
                }
            )


# =========================================================
# VIDEO UPLOAD ROUTE
# =========================================================

@router.post("/video")
async def upload_video(

    background_tasks: BackgroundTasks,

    file: UploadFile = File(...)
):

    try:

        # =================================================
        # VALIDATION
        # =================================================

        allowed_extensions = [

            ".mp4",
            ".avi",
            ".mov",
            ".mkv"
        ]

        extension = os.path.splitext(
            file.filename
        )[1].lower()

        if extension not in allowed_extensions:

            return JSONResponse(

                status_code=400,

                content={

                    "success": False,

                    "message":
                        "Unsupported video format"
                }
            )

        # =================================================
        # UNIQUE IDS
        # =================================================

        video_id = str(uuid.uuid4())

        unique_name = f"{video_id}_{file.filename}"

        upload_path = os.path.join(

            UPLOAD_FOLDER,

            unique_name
        )

        # =================================================
        # SAVE FILE
        # =================================================

        with open(upload_path, "wb") as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        # =================================================
        # FILE SIZE
        # =================================================

        file_size = round(

            os.path.getsize(upload_path)
            / (1024 * 1024),

            2
        )

        # =================================================
        # DATABASE ENTRY
        # =================================================

        video_document = {

            "video_id":
                video_id,

            "original_name":
                file.filename,

            "stored_name":
                unique_name,

            "upload_path":
                upload_path.replace("\\", "/"),

            "status":
                "PROCESSING",

            "uploaded_at":
                str(datetime.utcnow()),

            "file_size_mb":
                file_size,

            "processed_video":
                None,

            "frames_processed":
                0,

            "average_risk_score":
                0
        }

        if videos_collection:

            videos_collection.insert_one(
                video_document
            )

        # =================================================
        # BACKGROUND AI PROCESSING
        # =================================================

        background_tasks.add_task(

            process_uploaded_video,

            upload_path,

            video_id
        )

        # =================================================
        # RESPONSE
        # =================================================

        return JSONResponse(

            status_code=200,

            content={

                "success": True,

                "message":
                    "Video uploaded successfully",

                "data": {

                    "video_id":
                        video_id,

                    "status":
                        "PROCESSING",

                    "original_video":
                        upload_path.replace("\\", "/"),

                    "file_size_mb":
                        file_size,

                    "uploaded_at":
                        str(datetime.utcnow()),

                    "ai_engine":
                        "ACTIVE"
                }
            }
        )

    except Exception as e:

        return JSONResponse(

            status_code=500,

            content={

                "success": False,

                "message":
                    str(e)
            }
        )


# =========================================================
# GET VIDEO STATUS
# =========================================================

@router.get("/status/{video_id}")
async def get_video_status(
    video_id: str
):

    try:

        if not videos_collection:

            return JSONResponse(

                status_code=500,

                content={

                    "success": False,

                    "message":
                        "Database not connected"
                }
            )

        video = videos_collection.find_one({

            "video_id": video_id
        })

        if not video:

            return JSONResponse(

                status_code=404,

                content={

                    "success": False,

                    "message":
                        "Video not found"
                }
            )

        video["_id"] = str(
            video["_id"]
        )

        return JSONResponse(

            status_code=200,

            content={

                "success": True,

                "data":
                    video
            }
        )

    except Exception as e:

        return JSONResponse(

            status_code=500,

            content={

                "success": False,

                "message":
                    str(e)
            }
        )


# =========================================================
# GET ALL VIDEOS
# =========================================================

@router.get("/all")
async def get_all_videos():

    try:

        if not videos_collection:

            return JSONResponse(

                status_code=500,

                content={

                    "success": False,

                    "message":
                        "Database not connected"
                }
            )

        videos = list(

            videos_collection.find()

            .sort("uploaded_at", -1)
        )

        for video in videos:

            video["_id"] = str(
                video["_id"]
            )

        return JSONResponse(

            status_code=200,

            content={

                "success": True,

                "count":
                    len(videos),

                "data":
                    videos
            }
        )

    except Exception as e:

        return JSONResponse(

            status_code=500,

            content={

                "success": False,

                "message":
                    str(e)
            }
        )


# =========================================================
# DELETE VIDEO
# =========================================================

@router.delete("/{video_id}")
async def delete_video(
    video_id: str
):

    try:

        if not videos_collection:

            return JSONResponse(

                status_code=500,

                content={

                    "success": False,

                    "message":
                        "Database not connected"
                }
            )

        video = videos_collection.find_one({

            "video_id": video_id
        })

        if not video:

            return JSONResponse(

                status_code=404,

                content={

                    "success": False,

                    "message":
                        "Video not found"
                }
            )

        # =============================================
        # DELETE FILES
        # =============================================

        if os.path.exists(
            video["upload_path"]
        ):

            os.remove(
                video["upload_path"]
            )

        if (

            video.get("processed_video")

            and

            os.path.exists(
                video["processed_video"]
            )
        ):

            os.remove(
                video["processed_video"]
            )

        # =============================================
        # DELETE DATABASE ENTRY
        # =============================================

        videos_collection.delete_one({

            "video_id": video_id
        })

        return JSONResponse(

            status_code=200,

            content={

                "success": True,

                "message":
                    "Video deleted successfully"
            }
        )

    except Exception as e:

        return JSONResponse(

            status_code=500,

            content={

                "success": False,

                "message":
                    str(e)
            }
        )