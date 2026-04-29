import cv2
import base64
import numpy as np 
from config import WEBCAM_INDEX

def encode_frame(frame):
    _, buf = cv2.imencode(".jpg",frame)
    return base64.b64encode(buf).decode("utf-8")

def decode_upload(file_bytes):
    arr = np.frombuffer(file_bytes,np.uint8)
    return cv2.imdecode(arr,cv2.IMREAD_COLOR)

def get_webcam():
    cap = cv2.VideoCapture(WEBCAM_INDEX)
    if not cap.isOpened():
        raise IOError("Cannot open webcam")
    return cap