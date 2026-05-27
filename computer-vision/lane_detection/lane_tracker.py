import cv2
import numpy as np


# =====================================================
# REGION OF INTEREST
# =====================================================

def region_of_interest(image):

    height = image.shape[0]

    polygons = np.array([
        [
            (0, height),
            (image.shape[1], height),
            (image.shape[1] // 2, int(height * 0.6))
        ]
    ])

    mask = np.zeros_like(image)

    cv2.fillPoly(
        mask,
        polygons,
        255
    )

    masked_image = cv2.bitwise_and(
        image,
        mask
    )

    return masked_image


# =====================================================
# DETECT LANE LINES
# =====================================================

def detect_lane_lines(frame):

    # =============================================
    # GRAYSCALE
    # =============================================

    gray = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2GRAY
    )

    # =============================================
    # GAUSSIAN BLUR
    # =============================================

    blur = cv2.GaussianBlur(
        gray,
        (5, 5),
        0
    )

    # =============================================
    # CANNY EDGE DETECTION
    # =============================================

    edges = cv2.Canny(
        blur,
        50,
        150
    )

    # =============================================
    # ROI
    # =============================================

    cropped_edges = region_of_interest(
        edges
    )

    # =============================================
    # HOUGH LINE TRANSFORM
    # =============================================

    lines = cv2.HoughLinesP(
        cropped_edges,
        2,
        np.pi / 180,
        100,
        np.array([]),
        minLineLength=40,
        maxLineGap=5
    )

    return lines, cropped_edges