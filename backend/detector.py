from ultralytics import YOLO
from config import MODEL_PATH, CONFIDENCE, IMAGE_WIDTH, IMAGE_HEIGHT
    
class Detector:
    def __init__(self):
        self.model = YOLO(MODEL_PATH)
        self.class_names = self.model.names 
        print(self.class_names)

    def predict(self, img):
        results = self.model(img, conf=CONFIDENCE,imgsz=(IMAGE_WIDTH,IMAGE_HEIGHT))[0]
        detections = []
        for box in results.boxes:
            detections.append({
                "label" : self.class_names[int(box.cls[0])],
                "confidence" : round(float(box.conf[0]),2),
                "bbox" : box.xywhn[0].tolist()
            })
        return detections

Detector = Detector() #single instance ,reused everywhere
        
        
        
        