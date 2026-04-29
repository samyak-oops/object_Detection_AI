import { useMemo } from "react"
import { countByClass, sortByConfidence } from "../utils/formatDetections"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"

const COLORS = ["#3B8BD4", "#E2534A", "#4CAF50", "#FF9800", "#9C27B0", "#00BCD4"]

export function StatsPanel({ detections, fps }) {
  const classCounts = useMemo(() => countByClass(detections), [detections])
  const sorted      = useMemo(() => sortByConfidence(detections), [detections])

  const chartData = Object.entries(classCounts).map(([label, count]) => ({
    label, count
  }))

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* top metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        <MetricCard label="FPS"      value={fps} />
        <MetricCard label="Objects"  value={detections.length} />
        <MetricCard label="Classes"  value={Object.keys(classCounts).length} />
      </div>

      {/* bar chart */}
      {chartData.length > 0 && (
        <div>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 8 }}>
            Detected classes
          </p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="label" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => [value, "count"]}
                contentStyle={{ fontSize: 12 }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* detection list */}
      {sorted.length > 0 && (
        <div>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 8 }}>
            All detections
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {sorted.map((det, i) => (
              <DetectionRow key={i} det={det} />
            ))}
          </div>
        </div>
      )}

      {detections.length === 0 && (
        <p style={{ fontSize: 13, color: "var(--color-text-tertiary)", textAlign: "center" }}>
          No objects detected
        </p>
      )}
    </div>
  )
}

function MetricCard({ label, value }) {
  return (
    <div style={{
      background: "var(--color-background-secondary)",
      borderRadius: "var(--border-radius-md)",
      padding: "10px 12px"
    }}>
      <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: 0 }}>{label}</p>
      <p style={{ fontSize: 22, fontWeight: 500, margin: 0 }}>{value}</p>
    </div>
  )
}

function DetectionRow({ det }) {
  const pct = Math.round(det.confidence * 100)
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      background: "var(--color-background-primary)",
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--border-radius-md)",
      padding: "7px 12px"
    }}>
      <span style={{ fontSize: 13, fontWeight: 500, flex: 1 }}>{det.label}</span>
      <div style={{
        flex: 2, height: 6,
        background: "var(--color-background-secondary)",
        borderRadius: 3, overflow: "hidden"
      }}>
        <div style={{
          width: pct + "%", height: "100%",
          background: pct > 80 ? "#4CAF50" : pct > 50 ? "#FF9800" : "#E2534A",
          borderRadius: 3, transition: "width 0.3s ease"
        }} />
      </div>
      <span style={{ fontSize: 12, color: "var(--color-text-secondary)", minWidth: 32 }}>
        {pct}%
      </span>
    </div>
  )
}