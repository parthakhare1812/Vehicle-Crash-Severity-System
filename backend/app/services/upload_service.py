import os
import uuid
import shutil
from datetime import datetime

from app.database.db import (
    videos_collection
)

from app.config.settings import (

    UPLOAD_FOLDER,
    PROCESSED_FOLDER
)


# =========================================================
# SAVE VIDEO
# =========================================================

async def save_uploaded_video(file):

    video_id = str(uuid.uuid4())

    filename = f"{video_id}_{file.filename}"

    file_path = os.path.join(

        UPLOAD_FOLDER,
        filename
    )

    with open(file_path, "wb") as buffer:

        shutil.copyfileobj(

            file.file,
            buffer
        )

    data = {

        "video_id":
            video_id,

        "filename":
            filename,

        "original_path":
            file_path,

        "status":
            "UPLOADED",

        "uploaded_at":
            str(datetime.utcnow())
    }

    videos_collection.insert_one(data)

    return data


# =========================================================
# UPDATE VIDEO STATUS
# =========================================================

def update_video_status(

    video_id,
    status,
    processed_video=None
):

    update_data = {

        "status":
            status
    }

    if processed_video:

        update_data[
            "processed_video"
        ] = processed_video

    videos_collection.update_one(

        {
            "video_id":
                video_id
        },

        {
            "$set":
                update_data
        }
    )


# =========================================================
# FETCH VIDEO
# =========================================================

def fetch_video(video_id):

    return videos_collection.find_one({

        "video_id":
            video_id
    })