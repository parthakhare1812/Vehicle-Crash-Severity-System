import cv2
import os
import time
import random


UPLOAD_FOLDER = "uploads"
PROCESSED_FOLDER = "processed_videos"

os.makedirs(PROCESSED_FOLDER, exist_ok=True)


def process_video(video_path):

    cap = cv2.VideoCapture(video_path)

    filename = os.path.basename(video_path)

    output_path = os.path.join(
        PROCESSED_FOLDER,
        f"processed_{filename}"
    )

    fourcc = cv2.VideoWriter_fourcc(*'mp4v')

    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))

    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    fps = int(cap.get(cv2.CAP_PROP_FPS))


    out = cv2.VideoWriter(

        output_path,

        fourcc,

        fps,

        (width, height)
    )


    frame_count = 0

    total_risk_score = 0


    while cap.isOpened():

        success, frame = cap.read()

        if not success:
            break


        frame_count += 1


        # ============================================
        # SIMULATED AI DETECTION
        # ============================================

        risk_score = random.randint(50, 100)

        total_risk_score += risk_score


        color = (0, 0, 255)

        label = "HIGH RISK"

        if risk_score < 70:

            color = (0, 255, 255)

            label = "MEDIUM RISK"

        if risk_score < 60:

            color = (0, 255, 0)

            label = "SAFE"


        # ============================================
        # DRAW AI BOX
        # ============================================

        cv2.rectangle(

            frame,

            (100, 100),

            (500, 400),

            color,

            4
        )


        # ============================================
        # LABELS
        # ============================================

        cv2.putText(

            frame,

            f"{label} | AI SCORE: {risk_score}",

            (100, 80),

            cv2.FONT_HERSHEY_SIMPLEX,

            1,

            color,

            3
        )


        # ============================================
        # ENTERPRISE OVERLAY
        # ============================================

        cv2.putText(

            frame,

            "SMART ROAD SAFETY AI",

            (30, 40),

            cv2.FONT_HERSHEY_SIMPLEX,

            1,

            (255, 255, 255),

            2
        )


        cv2.putText(

            frame,

            f"FRAME: {frame_count}",

            (30, height - 40),

            cv2.FONT_HERSHEY_SIMPLEX,

            0.8,

            (255, 255, 255),

            2
        )


        out.write(frame)

        time.sleep(0.01)


    cap.release()

    out.release()


    average_risk = total_risk_score // max(frame_count, 1)


    return {

        "processed_video": output_path,

        "frames_processed": frame_count,

        "average_risk_score": average_risk
    }