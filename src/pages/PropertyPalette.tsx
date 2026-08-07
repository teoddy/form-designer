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
        <label htmlFor={`label-${field.id}`}>Label</label>
        <input
          id={`label-${field.id}`}
          value={field.label}
          onChange={e => update({ label: e.target.value })}
          readOnly={true}
        />

        <label htmlFor={`font-size-${field.id}`}>Font Size</label>
        <input
          id={`font-size-${field.id}`}
          type="number"
          value={field.fontSize}
          onChange={e => update({ fontSize: +e.target.value })}
        />

        <label htmlFor={`font-weight-${field.id}`}>Font Weight</label>
        <select
          id={`font-weight-${field.id}`}
          value={field.fontWeight}
          onChange={e => update({ fontWeight: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>

        <label htmlFor={`font-style-${field.id}`}>Font Style</label>
        <select
          id={`font-style-${field.id}`}
          value={field.fontStyle}
          onChange={e => update({ fontStyle: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="italic">Italic</option>
        </select>

        <label htmlFor={`text-color-${field.id}`}>Text Color</label>
        <input
          id={`text-color-${field.id}`}
          type="color"
          value={field.color}
          onChange={e => update({ color: e.target.value })}
        />

        <label htmlFor={`background-${field.id}`}>Background</label>
        <input
          id={`background-${field.id}`}
          type="color"
          value={field.background}
          onChange={e => update({ background: e.target.value })}
        />

        <label htmlFor={`text-align-${field.id}`}>Alignment</label>
        <select
          id={`text-align-${field.id}`}
          value={field.textAlign}
          onChange={e => update({ textAlign: e.target.value })}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>

        <label htmlFor={`wrap-${field.id}`}>Wrap</label>
        <select
          id={`wrap-${field.id}`}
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

        <label htmlFor={`pos-x-${field.id}`}>X</label>
        <input
          id={`pos-x-${field.id}`}
          type="number"
          value={field.x}
          onChange={e => update({ x: +e.target.value })}
        />

        <label htmlFor={`pos-y-${field.id}`}>Y</label>
        <input
          id={`pos-y-${field.id}`}
          type="number"
          value={field.y}
          onChange={e => update({ y: +e.target.value })}
        />

        <label htmlFor={`width-${field.id}`}>Width</label>
        <input
          id={`width-${field.id}`}
          type="number"
          value={field.width}
          onChange={e => update({ width: +e.target.value })}
        />

        <label htmlFor={`height-${field.id}`}>Height</label>
        <input
          id={`height-${field.id}`}
          type="number"
          value={field.height}
          onChange={e => update({ height: +e.target.value })}
        />
      </div>
    </div>
  );
}
