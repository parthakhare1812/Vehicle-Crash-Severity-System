import cv2
import numpy as np

from lane_tracker import (
    detect_lane_lines
)

from backend_api import (
    send_accident_alert
)


# =====================================================
# DRAW LANE LINES
# =====================================================

def draw_lines(
    frame,
    lines
):

    line_image = np.zeros_like(
        frame
    )

    if lines is not None:

        for line in lines:

            x1, y1, x2, y2 = line.reshape(4)

            cv2.line(
                line_image,
                (x1, y1),
                (x2, y2),
                (0, 255, 0),
                5
            )

    combined_image = cv2.addWeighted(
        frame,
        0.8,
        line_image,
        1,
        1
    )

    return combined_image


# =====================================================
# LANE DEVIATION DETECTION
# =====================================================

def detect_lane_violation(video_path):

    cap = cv2.VideoCapture(
        video_path
    )

    violation_detected = False

    frame_count = 0

    print("\n===================================")
    print("LANE DETECTION SYSTEM STARTED")
    print("===================================\n")

    while cap.isOpened():

        success, frame = cap.read()

        if not success:
            break

        frame_count += 1

        # =========================================
        # DETECT LANES
        # =========================================

        lines, edges = detect_lane_lines(
            frame
        )

        lane_frame = draw_lines(
            frame,
            lines
        )

        # =========================================
        # LANE ANALYSIS
        # =========================================

        if lines is not None:

            if len(lines) < 2:

                violation_detected = True

                # ================================
                # ALERT TEXT
                # ================================

                cv2.putText(
                    lane_frame,
                    "LANE VIOLATION DETECTED",
                    (50, 50),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    1,
                    (0, 0, 255),
                    3
                )

                print(
                    f"[FRAME {frame_count}] "
                    f"Lane Violation Detected"
                )

                # ================================
                # BACKEND ALERT
                # ================================

                send_accident_alert(
                    "Lane Violation"
                )

        # =========================================
        # DISPLAY FRAME
        # =========================================

        cv2.imshow(
            "Enterprise Lane Detection System",
            lane_frame
        )

        # =========================================
        # EXIT KEY
        # =========================================

        if cv2.waitKey(1) & 0xFF == ord("q"):

            break

    cap.release()

    cv2.destroyAllWindows()

    print("\n===================================")

    if violation_detected:

        print("LANE VIOLATION DETECTED")

    else:

        print("NO LANE VIOLATION DETECTED")

    print("===================================\n")


# =====================================================
# MAIN
# =====================================================

if __name__ == "__main__":

    VIDEO_PATH = "lane_video.mp4"

    detect_lane_violation(VIDEO_PATH)