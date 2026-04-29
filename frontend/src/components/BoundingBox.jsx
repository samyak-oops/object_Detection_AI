import { useEffect, useRef } from "react"
import { drawBoxes } from "../utils/drawBoxes"

export function BoundingBox({ detections, width, height }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    drawBoxes(ctx, detections, width, height)
  }, [detections, width, height])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
    />
  )
}