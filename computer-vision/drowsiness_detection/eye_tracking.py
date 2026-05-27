import cv2
import mediapipe as mp
import numpy as np


# =====================================================
# MEDIAPIPE FACE MESH
# =====================================================

mp_face_mesh = mp.solutions.face_mesh

face_mesh = mp_face_mesh.FaceMesh(
    static_image_mode=False,
    max_num_faces=1,
    refine_landmarks=True
)


# =====================================================
# EYE LANDMARK INDEXES
# =====================================================

LEFT_EYE = [362, 385, 387, 263, 373, 380]

RIGHT_EYE = [33, 160, 158, 133, 153, 144]


# =====================================================
# GET EYE LANDMARKS
# =====================================================

def get_eye_landmarks(frame):

    rgb_frame = cv2.cvtColor(
        frame,
        cv2.COLOR_BGR2RGB
    )

    results = face_mesh.process(
        rgb_frame
    )

    eye_data = []

    if results.multi_face_landmarks:

        for face_landmarks in results.multi_face_landmarks:

            h, w, _ = frame.shape

            left_eye = []
            right_eye = []

            # =========================================
            # LEFT EYE
            # =========================================

            for idx in LEFT_EYE:

                point = face_landmarks.landmark[idx]

                x = int(point.x * w)
                y = int(point.y * h)

                left_eye.append((x, y))

            # =========================================
            # RIGHT EYE
            # =========================================

            for idx in RIGHT_EYE:

                point = face_landmarks.landmark[idx]

                x = int(point.x * w)
                y = int(point.y * h)

                right_eye.append((x, y))

            eye_data.append(
                (
                    np.array(left_eye),
                    np.array(right_eye)
                )
            )

    return eye_data