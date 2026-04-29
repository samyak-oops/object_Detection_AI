import { useState, useRef } from "react"
import { BoundingBox } from "./BoundingBox"
import { sortByConfidence } from "../utils/formatDetections"

export function UploadMode({ confidence }) {
  const [preview,    setPreview]    = useState(null)
  const [detections, setDetections] = useState([])
  const [loading,    setLoading]    = useState(false)
  const [error,      setError]      = useState(null)
  const [size,       setSize]       = useState({ w: 0, h: 0 })
  const inputRef = useRef(null)

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) {
      setError("Please upload a valid image file.")
      return
    }

    // show preview immediately
    const url = URL.createObjectURL(file)
    setPreview(url)
    setDetections([])
    setError(null)
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res  = await fetch(
        import.meta.env.VITE_API_URL + "/detect",
        { method: "POST", body: formData }
      )
      const data = await res.json()

      const filtered = data.detections.filter(d => d.confidence >= confidence)
      setDetections(sortByConfidence(filtered))
    } catch (err) {
      setError("Detection failed. Make sure the backend is running.")
    } finally {
      setLoading(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    handleFile(e.dataTransfer.files[0])
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        style={{
          border: "1.5px dashed var(--color-border-secondary)",
          borderRadius: "var(--border-radius-lg)",
          padding: "2rem",
          textAlign: "center",
          cursor: "pointer",
          background: "var(--color-background-secondary)"
        }}
      >
        <p style={{ fontSize: 14, color: "var(--color-text-secondary)", margin: 0 }}>
          Click or drag an image here to detect objects
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={e => handleFile(e.target.files[0])}
        />
      </div>

      {error && (
        <p style={{ fontSize: 13, color: "var(--color-text-danger)" }}>{error}</p>
      )}

      {/* image preview + boxes */}
      {preview && (
        <div style={{ position: "relative", display: "inline-block" }}>
          <img
            src={preview}
            style={{ width: "100%", borderRadius: 8, display: "block" }}
            onLoad={e => setSize({ w: e.target.width, h: e.target.height })}
          />
          {loading && (
            <div style={{
              position: "absolute", inset: 0,
              background: "rgba(0,0,0,0.45)",
              display: "flex", alignItems: "center", justifyContent: "center",
              borderRadius: 8, color: "#fff", fontSize: 14
            }}>
              Detecting...
            </div>
          )}
          <BoundingBox detections={detections} width={size.w} height={size.h} />
        </div>
      )}

      {/* results list */}
      {detections.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>
            Found {detections.length} object{detections.length > 1 ? "s" : ""}
          </p>
          {detections.map((det, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between",
              padding: "7px 12px",
              background: "var(--color-background-primary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-md)",
              fontSize: 13
            }}>
              <span style={{ fontWeight: 500 }}>{det.label}</span>
              <span style={{ color: "var(--color-text-secondary)" }}>
                {Math.round(det.confidence * 100)}%
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}