import cv2


# =====================================================
# READ VIDEO FRAMES
# =====================================================

def process_video_frames(video_path):

    cap = cv2.VideoCapture(video_path)

    while cap.isOpened():

        success, frame = cap.read()

        if not success:
            break

        yield frame

    cap.release()