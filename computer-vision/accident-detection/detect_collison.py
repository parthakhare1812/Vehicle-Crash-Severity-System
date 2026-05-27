import cv2
import numpy as np
import time
import os

from yolo_model import get_yolo_model
from frame_processor import process_video_frames

from backend_api import (
    send_accident_alert
)


# =====================================================
# LOAD YOLO MODEL
# =====================================================

model = get_yolo_model()


# =====================================================
# OUTPUT DIRECTORY
# =====================================================

OUTPUT_DIR = "accident_frames"

os.makedirs(
    OUTPUT_DIR,
    exist_ok=True
)


# =====================================================
# CALCULATE OVERLAP AREA
# =====================================================

def calculate_overlap(box1, box2):

    x1, y1, x2, y2 = box1
    a1, b1, a2, b2 = box2

    overlap_x = max(
        0,
        min(x2, a2) - max(x1, a1)
    )

    overlap_y = max(
        0,
        min(y2, b2) - max(y1, b1)
    )

    overlap_area = overlap_x * overlap_y

    return overlap_area


# =====================================================
# ESTIMATE ACCIDENT SEVERITY
# =====================================================

def estimate_severity(overlap_area):

    if overlap_area > 20000:

        return "Fatal injury"

    elif overlap_area > 10000:

        return "Serious Injury"

    else:

        return "Slight Injury"


# =====================================================
# SAVE ACCIDENT FRAME
# =====================================================

def save_accident_frame(
    frame,
    severity
):

    timestamp = int(time.time())

    filename = f"{severity}_{timestamp}.jpg"

    save_path = os.path.join(
        OUTPUT_DIR,
        filename
    )

    cv2.imwrite(
        save_path,
        frame
    )

    print(
        f"\nAccident frame saved : {save_path}"
    )


# =====================================================
# MAIN ACCIDENT DETECTION FUNCTION
# =====================================================

def detect_collision(video_path):

    print("\n======================================")
    print("ENTERPRISE ACCIDENT DETECTION STARTED")
    print("======================================\n")

    collision_detected = False

    frame_count = 0

    # =============================================
    # PROCESS VIDEO FRAMES
    # =============================================

    for frame in process_video_frames(video_path):

        frame_count += 1

        # =========================================
        # YOLO TRACKING
        # =========================================

        results = model.track(
            frame,
            persist=True,
            verbose=False
        )

        annotated_frame = results[0].plot()

        # =========================================
        # EXTRACT BOUNDING BOXES
        # =========================================

        boxes = results[0].boxes.xyxy.cpu().numpy()

        # =========================================
        # COLLISION ANALYSIS
        # =========================================

        if len(boxes) >= 2:

            for i in range(len(boxes)):

                for j in range(i + 1, len(boxes)):

                    box1 = boxes[i]
                    box2 = boxes[j]

                    overlap_area = calculate_overlap(
                        box1,
                        box2
                    )

                    # =================================
                    # COLLISION DETECTED
                    # =================================

                    if overlap_area > 5000:

                        collision_detected = True

                        severity = estimate_severity(
                            overlap_area
                        )

                        # =============================
                        # SAVE ACCIDENT FRAME
                        # =============================

                        save_accident_frame(
                            annotated_frame,
                            severity
                        )

                        # =============================
                        # SEND ALERT TO BACKEND
                        # =============================

                        send_accident_alert(
                            severity
                        )

                        # =============================
                        # VISUAL ALERT
                        # =============================

                        cv2.putText(
                            annotated_frame,
                            f"COLLISION DETECTED",
                            (50, 50),
                            cv2.FONT_HERSHEY_SIMPLEX,
                            1,
                            (0, 0, 255),
                            3
                        )

                        cv2.putText(
                            annotated_frame,
                            f"Severity : {severity}",
                            (50, 100),
                            cv2.FONT_HERSHEY_SIMPLEX,
                            0.9,
                            (0, 255, 255),
                            2
                        )

                        cv2.putText(
                            annotated_frame,
                            f"Impact Score : {int(overlap_area)}",
                            (50, 150),
                            cv2.FONT_HERSHEY_SIMPLEX,
                            0.8,
                            (255, 255, 0),
                            2
                        )

                        print(
                            f"[FRAME {frame_count}] "
                            f"Collision Detected | "
                            f"Severity : {severity}"
                        )

        # =========================================
        # DISPLAY FRAME
        # =========================================

        cv2.imshow(
            "Enterprise Accident Detection System",
            annotated_frame
        )

        # =========================================
        # EXIT CONDITION
        # =========================================

        if cv2.waitKey(1) & 0xFF == ord("q"):

            break

    # =============================================
    # RELEASE RESOURCES
    # =============================================

    cv2.destroyAllWindows()

    # =============================================
    # FINAL RESULT
    # =============================================

    print("\n======================================")

    if collision_detected:

        print("ACCIDENT DETECTED SUCCESSFULLY")

    else:

        print("NO ACCIDENT DETECTED")

    print("======================================\n")


# =====================================================
# MAIN
# =====================================================

if __name__ == "__main__":

    VIDEO_PATH = "test_video.mp4"

    detect_collision(VIDEO_PATH)