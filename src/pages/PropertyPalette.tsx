// PropertyPalette.tsx
export default function PropertyPalette({ field, update }: any) {
  if (!field) return <div style={{ width: "280px", padding: "10px"}}>No field selected</div>;

  const idPrefix = `prop-${field.id}`;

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
        <label htmlFor={`${idPrefix}-label`}>Label</label>
        <input
          id={`${idPrefix}-label`}
          value={field.label}
          onChange={e => update({ label: e.target.value })}
          readOnly={true}
        />

        <label htmlFor={`${idPrefix}-fontSize`}>Font Size</label>
        <input
          id={`${idPrefix}-fontSize`}
          type="number"
          value={field.fontSize}
          onChange={e => update({ fontSize: +e.target.value })}
        />

        <label htmlFor={`${idPrefix}-fontWeight`}>Font Weight</label>
        <select
          id={`${idPrefix}-fontWeight`}
          value={field.fontWeight}
          onChange={e => update({ fontWeight: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>

        <label htmlFor={`${idPrefix}-fontStyle`}>Font Style</label>
        <select
          id={`${idPrefix}-fontStyle`}
          value={field.fontStyle}
          onChange={e => update({ fontStyle: e.target.value })}
        >
          <option value="normal">Normal</option>
          <option value="italic">Italic</option>
        </select>

        <label htmlFor={`${idPrefix}-color`}>Text Color</label>
        <input
          id={`${idPrefix}-color`}
          type="color"
          value={field.color}
          onChange={e => update({ color: e.target.value })}
        />

        <label htmlFor={`${idPrefix}-background`}>Background</label>
        <input
          id={`${idPrefix}-background`}
          type="color"
          value={field.background}
          onChange={e => update({ background: e.target.value })}
        />

        <label htmlFor={`${idPrefix}-textAlign`}>Alignment</label>
        <select
          id={`${idPrefix}-textAlign`}
          value={field.textAlign}
          onChange={e => update({ textAlign: e.target.value })}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>

        <label htmlFor={`${idPrefix}-wrap`}>Wrap</label>
        <select
          id={`${idPrefix}-wrap`}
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
        <label htmlFor={`${idPrefix}-x`}>X</label>
        <input
          id={`${idPrefix}-x`}
          type="number"
          value={field.x}
          onChange={e => update({ x: +e.target.value })}
        />

        <label htmlFor={`${idPrefix}-y`}>Y</label>
        <input
          id={`${idPrefix}-y`}
          type="number"
          value={field.y}
          onChange={e => update({ y: +e.target.value })}
        />

        <label htmlFor={`${idPrefix}-width`}>Width</label>
        <input
          id={`${idPrefix}-width`}
          type="number"
          value={field.width}
          onChange={e => update({ width: +e.target.value })}
        />

        <label htmlFor={`${idPrefix}-height`}>Height</label>
        <input
          id={`${idPrefix}-height`}
          type="number"
          value={field.height}
          onChange={e => update({ height: +e.target.value })}
        />
      </div>
    </div>
  );
}
