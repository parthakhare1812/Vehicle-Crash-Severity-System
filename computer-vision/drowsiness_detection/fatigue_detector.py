import cv2
import numpy as np

from scipy.spatial import distance

from eye_tracking import (
    get_eye_landmarks
)

from alert_system import (
    trigger_fatigue_alert
)


# =====================================================
# EYE ASPECT RATIO (EAR)
# =====================================================

def calculate_ear(eye):

    # Vertical distances
    A = distance.euclidean(
        eye[1],
        eye[5]
    )

    B = distance.euclidean(
        eye[2],
        eye[4]
    )

    # Horizontal distance
    C = distance.euclidean(
        eye[0],
        eye[3]
    )

    # EAR Calculation
    ear = (A + B) / (2.0 * C)

    return ear


# =====================================================
# FATIGUE DETECTION SYSTEM
# =====================================================

def detect_fatigue(video_path):

    # =============================================
    # LOAD VIDEO
    # =============================================

    cap = cv2.VideoCapture(
        video_path
    )

    # =============================================
    # FATIGUE PARAMETERS
    # =============================================

    EAR_THRESHOLD = 0.25

    CLOSED_EYE_FRAMES = 20

    counter = 0

    fatigue_detected = False

    frame_count = 0

    # =============================================
    # START MESSAGE
    # =============================================

    print("\n======================================")
    print("ENTERPRISE DROWSINESS DETECTION STARTED")
    print("======================================\n")

    # =============================================
    # PROCESS VIDEO
    # =============================================

    while cap.isOpened():

        success, frame = cap.read()

        if not success:

            break

        frame_count += 1

        # =========================================
        # GET EYE LANDMARKS
        # =========================================

        eye_data = get_eye_landmarks(
            frame
        )

        # =========================================
        # PROCESS EYES
        # =========================================

        for (
            left_eye,
            right_eye
        ) in eye_data:

            # =====================================
            # CALCULATE EAR
            # =====================================

            left_ear = calculate_ear(
                left_eye
            )

            right_ear = calculate_ear(
                right_eye
            )

            avg_ear = (
                left_ear + right_ear
            ) / 2.0

            # =====================================
            # DRAW EYES
            # =====================================

            cv2.polylines(
                frame,
                [left_eye],
                True,
                (0, 255, 0),
                1
            )

            cv2.polylines(
                frame,
                [right_eye],
                True,
                (0, 255, 0),
                1
            )

            # =====================================
            # DISPLAY EAR
            # =====================================

            cv2.putText(
                frame,
                f"EAR : {avg_ear:.2f}",
                (30, 40),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.8,
                (255, 255, 0),
                2
            )

            # =====================================
            # FATIGUE DETECTION
            # =====================================

            if avg_ear < EAR_THRESHOLD:

                counter += 1

            else:

                counter = 0

            # =====================================
            # DROWSINESS ALERT
            # =====================================

            if counter >= CLOSED_EYE_FRAMES:

                fatigue_detected = True

                # ================================
                # VISUAL ALERT
                # ================================

                cv2.putText(
                    frame,
                    "DROWSINESS DETECTED",
                    (50, 100),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    1,
                    (0, 0, 255),
                    3
                )

                cv2.putText(
                    frame,
                    "DRIVER FATIGUE ALERT",
                    (50, 150),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    0.9,
                    (0, 255, 255),
                    2
                )

                # ================================
                # TRIGGER BACKEND ALERT
                # ================================

                trigger_fatigue_alert()

                print(
                    f"[FRAME {frame_count}] "
                    f"Driver Fatigue Detected"
                )

        # =========================================
        # DISPLAY FRAME
        # =========================================

        cv2.imshow(
            "Enterprise Driver Monitoring System",
            frame
        )

        # =========================================
        # EXIT KEY
        # =========================================

        if cv2.waitKey(1) & 0xFF == ord("q"):

            break

    # =============================================
    # RELEASE RESOURCES
    # =============================================

    cap.release()

    cv2.destroyAllWindows()

    # =============================================
    # FINAL RESULT
    # =============================================

    print("\n======================================")

    if fatigue_detected:

        print("DROWSINESS DETECTED SUCCESSFULLY")

    else:

        print("NO DROWSINESS DETECTED")

    print("======================================\n")


# =====================================================
# MAIN
# =====================================================

if __name__ == "__main__":

    VIDEO_PATH = "driver_video.mp4"

    detect_fatigue(VIDEO_PATH)