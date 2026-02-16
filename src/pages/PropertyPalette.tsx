// PropertyPalette.tsx
export default function PropertyPalette({ field, update }: any) {
  if (!field) return <div style={{ width: "280px", padding: "10px"}}>No field selected</div>;

  return (
    <div
      style={{
        width: 280,
        padding: 10,
        borderLeft: "1px solid #ccc"
      }}
    >
      <h3>Properties</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "100px 1fr",
          gap: "6px 10px",
          alignItems: "center"
        }}
      >
        <label>Label</label>
        <input
          value={field.label}
          onChange={e => update({ label: e.target.value })}
          readOnly={true}
        />

        <label>Font Size</label>
        <input
          type="number"
          value={field.fontSize}
          onChange={e => update({ fontSize: +e.target.value })}
        />

        <label>Font Weight</label>
        <select
          value={field.fontWeight}
          onChange={e => update({ fontWeight: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>

        <label>Font Style</label>
        <select
          value={field.fontStyle}
          onChange={e => update({ fontStyle: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="italic">Italic</option>
        </select>

        <label>Text Color</label>
        <input
          type="color"
          value={field.color}
          onChange={e => update({ color: e.target.value })}
        />

        <label>Background</label>
        <input
          type="color"
          value={field.background}
          onChange={e => update({ background: e.target.value })}
        />

        <label>Alignment</label>
        <select
          value={field.textAlign}
          onChange={e => update({ textAlign: e.target.value })}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>

        <label>Wrap</label>
        <select
          value={field.wrap ? "wrap" : "no-wrap"}
          onChange={e => update({ wrap: e.target.value === "wrap" })}
        >
          <option value="wrap">Wrap</option>
          <option value="no-wrap">No Wrap</option>
        </select>

        <div
          style={{
            gridColumn: "1 / -1",
            marginTop: 8,
            paddingTop: 8,
            borderTop: "1px solid #ddd",
            fontWeight: "bold"
          }}
        >
          Position
        </div>
        <label>X</label>
        <input
          type="number"
          value={field.x}
          onChange={e => update({ x: +e.target.value })}
        />

        <label>Y</label>
        <input
          type="number"
          value={field.y}
          onChange={e => update({ y: +e.target.value })}
        />

        <label>Width</label>
        <input
          type="number"
          value={field.width}
          onChange={e => update({ width: +e.target.value })}
        />

        <label>Height</label>
        <input
          type="number"
          value={field.height}
          onChange={e => update({ height: +e.target.value })}
        />
      </div>
    </div>
  );
}