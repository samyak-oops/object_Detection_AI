import { useState } from "react"
import { VideoFeed } from "./components/VideoFeed"
import { StatsPanel } from "./components/Statspanel"
import { UploadMode } from "./components/UploadMode"
import { ConfidenceSlider } from "./components/ConfidenceSlider"
import { useDetection } from "./hooks/useDetection"
import { useFPS } from "./hooks/useFPS"

export default function App() {
  const [confidence, setConfidence] = useState(0.5)
  const [mode, setMode]             = useState("live")

  const { frame, detections, connected } = useDetection(confidence)
  const fps = useFPS(frame)

  return (
    <div style={{
      maxWidth: 1100,
      margin: "0 auto",
      padding: "2rem 1.5rem",
      fontFamily: "sans-serif"
    }}>

      {/* header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "1.5rem"
      }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 500, margin: 0 }}>
            Object Detection
          </h1>
          <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
            YOLOv8 + FastAPI + React
          </p>
        </div>

        {/* live / upload toggle */}
        <div style={{
          display: "flex",
          gap: 6,
          background: "#1a1a1a",
          padding: 4,
          borderRadius: 10,
          border: "0.5px solid #333"
        }}>
          {["live", "upload"].map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                padding: "6px 18px",
                borderRadius: 7,
                border: "none",
                fontSize: 13,
                fontWeight: mode === m ? 500 : 400,
                background: mode === m ? "#2a2a2a" : "transparent",
                color: mode === m ? "#fff" : "#888",
                transition: "all 0.15s"
              }}
            >
              {m === "live" ? "Live webcam" : "Upload image"}
            </button>
          ))}
        </div>
      </div>

      {/* confidence slider */}
      <div style={{
        background: "#1a1a1a",
        border: "0.5px solid #2a2a2a",
        borderRadius: 12,
        padding: "12px 16px",
        marginBottom: "1.25rem"
      }}>
        <ConfidenceSlider value={confidence} onChange={setConfidence} />
      </div>

      {/* main layout — feed left, stats right */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 320px",
        gap: 16,
        alignItems: "start"
      }}>

        {/* left — video or upload */}
        <div style={{
          background: "#1a1a1a",
          border: "0.5px solid #2a2a2a",
          borderRadius: 12,
          padding: "1rem",
          minHeight: 480
        }}>
          {mode === "live"
            ? <VideoFeed
                frame={frame}
                detections={detections}
                connected={connected}
                fps={fps}
              />
            : <UploadMode confidence={confidence} />
          }
        </div>

        {/* right — stats panel */}
        <div style={{
          background: "#1a1a1a",
          border: "0.5px solid #2a2a2a",
          borderRadius: 12,
          padding: "1rem"
        }}>
          <p style={{
            fontSize: 13,
            fontWeight: 500,
            marginBottom: "1rem",
            color: "#aaa"
          }}>
            Live stats
          </p>
          <StatsPanel detections={detections} fps={fps} />
        </div>

      </div>

      {/* footer */}
      <p style={{
        textAlign: "center",
        fontSize: 12,
        color: "#555",
        marginTop: "2rem"
      }}>
        Backend: {import.meta.env.VITE_API_URL} &nbsp;|&nbsp;
        Model: YOLOv8n &nbsp;|&nbsp;
        Confidence: {Math.round(confidence * 100)}%
      </p>

    </div>
  )
}