from ultralytics import YOLO

model = YOLO("yolov8n.pt")

results = model("https://ultralytics.com/images/bus.jpg")

result = results[0]

for box in result.boxes:
    label = result.names[int(box.cls)]
    conf  = float(box.conf)
    x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
    print(f"{label:10s}  {conf:.0%}  →  box: [{x1}, {y1}, {x2}, {y2}]")

result[0].show()