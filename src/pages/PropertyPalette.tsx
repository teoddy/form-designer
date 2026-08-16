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
        <label htmlFor="property-label">Label</label>
        <input
          id="property-label"
          value={field.label}
          onChange={e => update({ label: e.target.value })}
          readOnly={true}
        />

        <label htmlFor="property-font-size">Font Size</label>
        <input
          id="property-font-size"
          type="number"
          value={field.fontSize}
          onChange={e => update({ fontSize: +e.target.value })}
        />

        <label htmlFor="property-font-weight">Font Weight</label>
        <select
          id="property-font-weight"
          value={field.fontWeight}
          onChange={e => update({ fontWeight: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>

        <label htmlFor="property-font-style">Font Style</label>
        <select
          id="property-font-style"
          value={field.fontStyle}
          onChange={e => update({ fontStyle: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="italic">Italic</option>
        </select>

        <label htmlFor="property-color">Text Color</label>
        <input
          id="property-color"
          type="color"
          value={field.color}
          onChange={e => update({ color: e.target.value })}
        />

        <label htmlFor="property-bg">Background</label>
        <input
          id="property-bg"
          type="color"
          value={field.background}
          onChange={e => update({ background: e.target.value })}
        />

        <label htmlFor="property-text-align">Alignment</label>
        <select
          id="property-text-align"
          value={field.textAlign}
          onChange={e => update({ textAlign: e.target.value })}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>

        <label htmlFor="property-wrap">Wrap</label>
        <select
          id="property-wrap"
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
        <label htmlFor="property-x">X</label>
        <input
          id="property-x"
          type="number"
          value={field.x}
          onChange={e => update({ x: +e.target.value })}
        />

        <label htmlFor="property-y">Y</label>
        <input
          id="property-y"
          type="number"
          value={field.y}
          onChange={e => update({ y: +e.target.value })}
        />

        <label htmlFor="property-width">Width</label>
        <input
          id="property-width"
          type="number"
          value={field.width}
          onChange={e => update({ width: +e.target.value })}
        />

        <label htmlFor="property-height">Height</label>
        <input
          id="property-height"
          type="number"
          value={field.height}
          onChange={e => update({ height: +e.target.value })}
        />
      </div>
    </div>
  );
}
