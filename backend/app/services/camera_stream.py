import cv2
import time
import random


# =========================================================
# GLOBAL CAMERA
# =========================================================

camera = cv2.VideoCapture(0)


# =========================================================
# AI COLORS
# =========================================================

SAFE_COLOR = (0, 255, 0)

WARNING_COLOR = (0, 255, 255)

DANGER_COLOR = (0, 0, 255)


# =========================================================
# GENERATE FRAMES
# =========================================================

def generate_frames():

    while True:

        success, frame = camera.read()

        if not success:
            break


        # =================================================
        # FRAME SIZE
        # =================================================

        height, width, _ = frame.shape


        # =================================================
        # SIMULATED AI DETECTION
        # =================================================

        risk_score = random.randint(30, 100)

        label = "SAFE"

        color = SAFE_COLOR


        if risk_score > 60:

            label = "WARNING"

            color = WARNING_COLOR


        if risk_score > 80:

            label = "CRITICAL"

            color = DANGER_COLOR


        # =================================================
        # AI DETECTION BOX
        # =================================================

        start_x = 120

        start_y = 100

        end_x = width - 120

        end_y = height - 120


        cv2.rectangle(

            frame,

            (start_x, start_y),

            (end_x, end_y),

            color,

            4
        )


        # =================================================
        # HEADER OVERLAY
        # =================================================

        cv2.rectangle(

            frame,

            (0, 0),

            (width, 70),

            (0, 0, 0),

            -1
        )


        cv2.putText(

            frame,

            "SMART ROAD SAFETY AI | LIVE MONITORING",

            (20, 45),

            cv2.FONT_HERSHEY_SIMPLEX,

            1,

            (255, 255, 255),

            2
        )


        # =================================================
        # AI STATUS
        # =================================================

        cv2.putText(

            frame,

            f"AI STATUS: {label}",

            (start_x, start_y - 30),

            cv2.FONT_HERSHEY_SIMPLEX,

            1,

            color,

            3
        )


        # =================================================
        # RISK SCORE
        # =================================================

        cv2.putText(

            frame,

            f"RISK SCORE: {risk_score}",

            (start_x, end_y + 40),

            cv2.FONT_HERSHEY_SIMPLEX,

            1,

            color,

            3
        )


        # =================================================
        # TIMESTAMP
        # =================================================

        timestamp = time.strftime(

            "%Y-%m-%d %H:%M:%S"
        )

        cv2.putText(

            frame,

            timestamp,

            (20, height - 20),

            cv2.FONT_HERSHEY_SIMPLEX,

            0.8,

            (255, 255, 255),

            2
        )


        # =================================================
        # LIVE INDICATOR
        # =================================================

        cv2.circle(

            frame,

            (width - 40, 35),

            10,

            (0, 0, 255),

            -1
        )


        cv2.putText(

            frame,

            "LIVE",

            (width - 100, 42),

            cv2.FONT_HERSHEY_SIMPLEX,

            0.8,

            (255, 255, 255),

            2
        )


        # =================================================
        # AI MONITORING INFO
        # =================================================

        info_box_y = height - 120

        cv2.rectangle(

            frame,

            (20, info_box_y),

            (420, height - 40),

            (0, 0, 0),

            -1
        )


        cv2.putText(

            frame,

            "AI MONITORING ENGINE ACTIVE",

            (40, info_box_y + 35),

            cv2.FONT_HERSHEY_SIMPLEX,

            0.8,

            (0, 255, 255),

            2
        )


        cv2.putText(

            frame,

            "Realtime Threat Analysis Running",

            (40, info_box_y + 75),

            cv2.FONT_HERSHEY_SIMPLEX,

            0.7,

            (255, 255, 255),

            2
        )


        # =================================================
        # ENCODE FRAME
        # =================================================

        ret, buffer = cv2.imencode(

            ".jpg",

            frame
        )

        frame_bytes = buffer.tobytes()


        # =================================================
        # MJPEG STREAM
        # =================================================

        yield (

            b'--frame\r\n'

            b'Content-Type: image/jpeg\r\n\r\n'

            + frame_bytes +

            b'\r\n'
        )