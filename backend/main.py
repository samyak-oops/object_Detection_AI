from fastapi import FastAPI, WebSocket, WebSocketDisconnect, UploadFile
import asyncio
from concurrent.futures import ThreadPoolExecutor
from fastapi.middleware.cors import CORSMiddleware
from detector import Detector
from frame_processor import encode_frame, decode_upload, get_webcam
from schemas import DetectionsResponse

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Thread pool for blocking CPU/IO work
_executor = ThreadPoolExecutor(max_workers=2)

TARGET_FPS = 15
FRAME_INTERVAL = 1.0 / TARGET_FPS


def _grab_and_detect(cap):
    """Blocking: read one frame and run YOLO. Runs in thread pool."""
    ret, frame = cap.read()
    if not ret:
        return None, []
    detections = Detector.predict(frame)
    img_encoded = encode_frame(frame)
    return img_encoded, detections


@app.get("/")
def root():
    return {"status": "running"}


@app.post("/detect", response_model=DetectionsResponse)
async def detect_image(file: UploadFile):
    img = decode_upload(await file.read())
    detections = await asyncio.get_event_loop().run_in_executor(
        _executor, Detector.predict, img
    )
    return {"detections": detections}


@app.websocket("/ws")
async def websocket_detect(ws: WebSocket):
    await ws.accept()
    cap = get_webcam()
    loop = asyncio.get_event_loop()
    try:
        while True:
            img_encoded, detections = await loop.run_in_executor(
                _executor, _grab_and_detect, cap
            )
            if img_encoded is None:
                break
            await ws.send_json({
                "frame": img_encoded,
                "detections": detections,
            })
            await asyncio.sleep(FRAME_INTERVAL)
            print("Detections:", detections)
    except WebSocketDisconnect:
        print("Client disconnected")
    except Exception as e:
        print(f"WebSocket error: {e}")
    finally:
        cap.release()
