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
        <label htmlFor={`field-label-${field.id}`}>Label</label>
        <input
          id={`field-label-${field.id}`}
          value={field.label}
          onChange={e => update({ label: e.target.value })}
          readOnly={true}
        />

        <label htmlFor={`field-fontSize-${field.id}`}>Font Size</label>
        <input
          id={`field-fontSize-${field.id}`}
          type="number"
          value={field.fontSize}
          onChange={e => update({ fontSize: +e.target.value })}
        />

        <label htmlFor={`field-fontWeight-${field.id}`}>Font Weight</label>
        <select
          id={`field-fontWeight-${field.id}`}
          value={field.fontWeight}
          onChange={e => update({ fontWeight: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>

        <label htmlFor={`field-fontStyle-${field.id}`}>Font Style</label>
        <select
          id={`field-fontStyle-${field.id}`}
          value={field.fontStyle}
          onChange={e => update({ fontStyle: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="italic">Italic</option>
        </select>

        <label htmlFor={`field-color-${field.id}`}>Text Color</label>
        <input
          id={`field-color-${field.id}`}
          type="color"
          value={field.color}
          onChange={e => update({ color: e.target.value })}
        />

        <label htmlFor={`field-background-${field.id}`}>Background</label>
        <input
          id={`field-background-${field.id}`}
          type="color"
          value={field.background}
          onChange={e => update({ background: e.target.value })}
        />

        <label htmlFor={`field-textAlign-${field.id}`}>Alignment</label>
        <select
          id={`field-textAlign-${field.id}`}
          value={field.textAlign}
          onChange={e => update({ textAlign: e.target.value })}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>

        <label htmlFor={`field-wrap-${field.id}`}>Wrap</label>
        <select
          id={`field-wrap-${field.id}`}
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
        <label htmlFor={`field-x-${field.id}`}>X</label>
        <input
          id={`field-x-${field.id}`}
          type="number"
          value={field.x}
          onChange={e => update({ x: +e.target.value })}
        />

        <label htmlFor={`field-y-${field.id}`}>Y</label>
        <input
          id={`field-y-${field.id}`}
          type="number"
          value={field.y}
          onChange={e => update({ y: +e.target.value })}
        />

        <label htmlFor={`field-width-${field.id}`}>Width</label>
        <input
          id={`field-width-${field.id}`}
          type="number"
          value={field.width}
          onChange={e => update({ width: +e.target.value })}
        />

        <label htmlFor={`field-height-${field.id}`}>Height</label>
        <input
          id={`field-height-${field.id}`}
          type="number"
          value={field.height}
          onChange={e => update({ height: +e.target.value })}
        />
      </div>
    </div>
  );
}
