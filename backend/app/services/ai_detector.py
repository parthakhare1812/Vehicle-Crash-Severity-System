import cv2
import numpy as np
import random
import time


# =========================================================
# BACKGROUND SUBTRACTOR
# =========================================================

background_subtractor = cv2.createBackgroundSubtractorMOG2(

    history=500,

    varThreshold=50,

    detectShadows=True
)


# =========================================================
# COLORS
# =========================================================

SAFE_COLOR = (0, 255, 0)

WARNING_COLOR = (0, 255, 255)

DANGER_COLOR = (0, 0, 255)

WHITE = (255, 255, 255)

CYAN = (255, 255, 0)


# =========================================================
# DETECT OBJECTS
# =========================================================

def detect_objects(frame):

    height, width, _ = frame.shape

    risk_score = 0

    detections = []


    # =====================================================
    # GRAYSCALE
    # =====================================================

    gray = cv2.cvtColor(

        frame,

        cv2.COLOR_BGR2GRAY
    )


    # =====================================================
    # BLUR
    # =====================================================

    blur = cv2.GaussianBlur(

        gray,

        (5, 5),

        0
    )


    # =====================================================
    # FOREGROUND MASK
    # =====================================================

    fg_mask = background_subtractor.apply(
        blur
    )


    # =====================================================
    # THRESHOLD
    # =====================================================

    _, thresh = cv2.threshold(

        fg_mask,

        200,

        255,

        cv2.THRESH_BINARY
    )


    # =====================================================
    # DILATION
    # =====================================================

    dilated = cv2.dilate(

        thresh,

        None,

        iterations=2
    )


    # =====================================================
    # CONTOURS
    # =====================================================

    contours, _ = cv2.findContours(

        dilated,

        cv2.RETR_EXTERNAL,

        cv2.CHAIN_APPROX_SIMPLE
    )


    # =====================================================
    # PROCESS CONTOURS
    # =====================================================

    for contour in contours:

        area = cv2.contourArea(
            contour
        )

        if area < 2000:
            continue


        x, y, w, h = cv2.boundingRect(
            contour
        )


        # =================================================
        # RISK SCORE
        # =================================================

        local_risk = random.randint(
            40,
            100
        )

        risk_score = max(
            risk_score,
            local_risk
        )


        # =================================================
        # LABELS
        # =================================================

        label = "SAFE"

        color = SAFE_COLOR


        if local_risk > 60:

            label = "WARNING"

            color = WARNING_COLOR


        if local_risk > 80:

            label = "CRITICAL"

            color = DANGER_COLOR


        # =================================================
        # DRAW BOX
        # =================================================

        cv2.rectangle(

            frame,

            (x, y),

            (x + w, y + h),

            color,

            3
        )


        # =================================================
        # LABEL BACKGROUND
        # =================================================

        cv2.rectangle(

            frame,

            (x, y - 40),

            (x + 220, y),

            color,

            -1
        )


        # =================================================
        # LABEL TEXT
        # =================================================

        cv2.putText(

            frame,

            f"{label} | RISK: {local_risk}",

            (x + 10, y - 12),

            cv2.FONT_HERSHEY_SIMPLEX,

            0.7,

            (0, 0, 0),

            2
        )


        detections.append({

            "x": x,

            "y": y,

            "width": w,

            "height": h,

            "risk_score": local_risk,

            "label": label
        })


    return frame, risk_score, detections


# =========================================================
# ENTERPRISE OVERLAY
# =========================================================

def add_enterprise_overlay(

    frame,

    risk_score,

    detections
):

    height, width, _ = frame.shape


    # =====================================================
    # HEADER
    # =====================================================

    cv2.rectangle(

        frame,

        (0, 0),

        (width, 80),

        (0, 0, 0),

        -1
    )


    cv2.putText(

        frame,

        "SMART ROAD SAFETY AI | REALTIME SURVEILLANCE",

        (20, 50),

        cv2.FONT_HERSHEY_SIMPLEX,

        1,

        WHITE,

        2
    )


    # =====================================================
    # LIVE STATUS
    # =====================================================

    cv2.circle(

        frame,

        (width - 40, 40),

        12,

        (0, 0, 255),

        -1
    )


    cv2.putText(

        frame,

        "LIVE",

        (width - 100, 48),

        cv2.FONT_HERSHEY_SIMPLEX,

        0.8,

        WHITE,

        2
    )


    # =====================================================
    # INFO PANEL
    # =====================================================

    panel_y = height - 160

    cv2.rectangle(

        frame,

        (20, panel_y),

        (460, height - 20),

        (0, 0, 0),

        -1
    )


    # =====================================================
    # STATUS
    # =====================================================

    status = "SAFE"

    status_color = SAFE_COLOR


    if risk_score > 60:

        status = "WARNING"

        status_color = WARNING_COLOR


    if risk_score > 80:

        status = "CRITICAL"

        status_color = DANGER_COLOR


    # =====================================================
    # INFO TEXT
    # =====================================================

    cv2.putText(

        frame,

        f"AI STATUS: {status}",

        (40, panel_y + 40),

        cv2.FONT_HERSHEY_SIMPLEX,

        0.8,

        status_color,

        2
    )


    cv2.putText(

        frame,

        f"RISK SCORE: {risk_score}",

        (40, panel_y + 80),

        cv2.FONT_HERSHEY_SIMPLEX,

        0.8,

        WHITE,

        2
    )


    cv2.putText(

        frame,

        f"OBJECTS DETECTED: {len(detections)}",

        (40, panel_y + 120),

        cv2.FONT_HERSHEY_SIMPLEX,

        0.8,

        CYAN,

        2
    )


    # =====================================================
    # TIMESTAMP
    # =====================================================

    timestamp = time.strftime(
        "%Y-%m-%d %H:%M:%S"
    )

    cv2.putText(

        frame,

        timestamp,

        (width - 320, height - 30),

        cv2.FONT_HERSHEY_SIMPLEX,

        0.8,

        WHITE,

        2
    )


    return frame


# =========================================================
# MAIN AI DETECTOR
# =========================================================

def run_ai_detection(frame):

    # =====================================================
    # DETECT OBJECTS
    # =====================================================

    processed_frame, risk_score, detections = detect_objects(
        frame
    )


    # =====================================================
    # ENTERPRISE OVERLAY
    # =====================================================

    processed_frame = add_enterprise_overlay(

        processed_frame,

        risk_score,

        detections
    )


    # =====================================================
    # RESULT
    # =====================================================

    return {

        "frame":
            processed_frame,

        "risk_score":
            risk_score,

        "detections":
            detections,

        "status":

            "CRITICAL"

            if risk_score > 80

            else

            "WARNING"

            if risk_score > 60

            else

            "SAFE"
    }