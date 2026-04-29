export function ConfidenceSlider({ value, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <label style={{ fontSize: 14 }}>Min confidence</label>
      <input
        type="range" min="0" max="100" step="1"
        value={Math.round(value * 100)}
        onChange={e => onChange(e.target.value / 100)}
        style={{ flex: 1 }}
      />
      <span style={{ fontSize: 14, minWidth: 36 }}>
        {Math.round(value * 100)}%
      </span>
    </div>
  )
}