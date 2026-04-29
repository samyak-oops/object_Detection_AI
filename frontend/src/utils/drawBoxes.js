const COLORS = [
  "#3B8BD4", "#E2534A", "#4CAF50",
  "#FF9800", "#9C27B0", "#00BCD4"
]

function getColor(label){
    let hash = 0
    for (let c of label) hash = c.charCodeAt(0) + ((hash << 5) - hash)
        return COLORS[Math.abs(hash) % COLORS.length]
}

export function drawBoxes(ctx, detections, width, height){
    ctx.clearRect(0, 0, width, height)

     detections.forEach(({ label, confidence, bbox }) => {
    const [cx, cy, w, h] = bbox
    const x    = (cx - w / 2) * width
    const y    = (cy - h / 2) * height
    const boxW = w * width
    const boxH = h * height
    const color = getColor(label)
    const text  = `${label} ${Math.round(confidence * 100)}%`

    ctx.strokeStyle = color
    ctx.lineWidth   = 2
    ctx.strokeRect(x, y, boxW, boxH)

    const textW = ctx.measureText(text).width + 10
    ctx.fillStyle = color
    ctx.fillRect(x - 1, y - 22, textW, 22)

    ctx.fillStyle = "#ffffff"
    ctx.font      = "13px sans-serif"
    ctx.fillText(text, x + 4, y - 6)
  })
}