// group detections by label and count them
export function countByClass(detections) {
    return detections.reduce((acc, {label}) => {
        acc[label] = (acc[label] || 0) +1
        return acc
    },{})
}

//get the highest confidence detection per class
export function topPerClass(detections){
    const best = {}
    detections.forEach(det => {
        if(!best[det.label]|| det.confidence > best[det.label].confidence){
            best[det.label] = det
        }
    })
    return Object.values(best)
}

//sort detections by confidence descending
export function sortByConfidence(detections){
    return [...detections].sort((a,b) => b.confidence - a.confidence)
}

//convert normalised bbox to pixel coords
export function bboxToPixels(bbox, width, height) {
  const [cx, cy, w, h] = bbox
  return {
    x:    (cx - w / 2) * width,
    y:    (cy - h / 2) * height,
    boxW: w * width,
    boxH: h * height
  }
}

// format confidence as percentage string
export function formatConf(confidence) {
  return Math.round(confidence * 100) + "%"
}