import { useRef, useState } from "react"
import { BoundingBox } from "./BoundingBox"

export function VideoFeed({ frame, detections, connected, fps }) {
  const [size, setSize] = useState({ w: 640, h: 480 })

  return (
    <div style={{ position: "relative", display: "inline-block", width: "100%" }}>

      {/* connection badge */}
      <span style={{
        position: "absolute", top: 10, left: 10, zIndex: 10,
        background: connected ? "#4CAF50" : "#E2534A",
        color: "#fff", fontSize: 12,
        padding: "3px 10px", borderRadius: 20
      }}>
        {connected ? "Live" : "Disconnected"}
      </span>

      {/* fps badge */}
      <span style={{
        position: "absolute", top: 10, right: 10, zIndex: 10,
        background: "rgba(0,0,0,0.55)", color: "#fff",
        fontSize: 12, padding: "3px 10px", borderRadius: 20
      }}>
        {fps} FPS
      </span>

      {/* frame */}
      {frame
        ? <img
            src={frame}
            style={{ width: "100%", display: "block", borderRadius: 8 }}
            onLoad={e => setSize({ w: e.target.width, h: e.target.height })}
          />
        : <div style={{
            width: "100%", height: 420,
            background: "#111", borderRadius: 8,
            display: "flex", alignItems: "center",
            justifyContent: "center",
            color: "#555", fontSize: 14
          }}>
            Waiting for stream...
          </div>
      }

      {/* bounding boxes overlay */}
      <BoundingBox detections={detections} width={size.w} height={size.h} />
    </div>
  )
}