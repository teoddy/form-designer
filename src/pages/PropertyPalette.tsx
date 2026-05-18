// PropertyPalette.tsx
import type { FormField } from "./types";

interface PropertyPaletteProps {
  field: FormField | undefined;
  update: (data: Partial<FormField>) => void;
  onDelete: () => void;
}

export default function PropertyPalette({ field, update, onDelete }: PropertyPaletteProps) {
  if (!field) return <div style={{ width: "280px", padding: "10px" }}>No field selected</div>;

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
        <label htmlFor="prop-label">Label</label>
        <input
          id="prop-label"
          value={field.label}
          onChange={e => update({ label: e.target.value })}
          readOnly={true}
        />

        <label htmlFor="prop-fontsize">Font Size</label>
        <input
          id="prop-fontsize"
          type="number"
          value={field.fontSize}
          onChange={e => update({ fontSize: +e.target.value })}
        />

        <label htmlFor="prop-fontweight">Font Weight</label>
        <select
          id="prop-fontweight"
          value={field.fontWeight}
          onChange={e => update({ fontWeight: e.target.value as "normal" | "bold" })}
        >
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>

        <label htmlFor="prop-fontstyle">Font Style</label>
        <select
          id="prop-fontstyle"
          value={field.fontStyle}
          onChange={e => update({ fontStyle: e.target.value as "normal" | "italic" })}
        >
          <option value="normal">Normal</option>
          <option value="italic">Italic</option>
        </select>

        <label htmlFor="prop-color">Text Color</label>
        <input
          id="prop-color"
          type="color"
          value={field.color}
          onChange={e => update({ color: e.target.value })}
        />

        <label htmlFor="prop-bg">Background</label>
        <input
          id="prop-bg"
          type="color"
          value={field.background}
          onChange={e => update({ background: e.target.value })}
        />

        <label htmlFor="prop-align">Alignment</label>
        <select
          id="prop-align"
          value={field.textAlign}
          onChange={e => update({ textAlign: e.target.value as "left" | "center" | "right" })}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>

        <label htmlFor="prop-wrap">Wrap</label>
        <select
          id="prop-wrap"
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
        <label htmlFor="prop-x">X</label>
        <input
          id="prop-x"
          type="number"
          value={field.x}
          onChange={e => update({ x: +e.target.value })}
        />

        <label htmlFor="prop-y">Y</label>
        <input
          id="prop-y"
          type="number"
          value={field.y}
          onChange={e => update({ y: +e.target.value })}
        />

        <label htmlFor="prop-width">Width</label>
        <input
          id="prop-width"
          type="number"
          value={field.width}
          onChange={e => update({ width: +e.target.value })}
        />

        <label htmlFor="prop-height">Height</label>
        <input
          id="prop-height"
          type="number"
          value={field.height}
          onChange={e => update({ height: +e.target.value })}
        />

        <div
          style={{
            gridColumn: "1 / -1",
            marginTop: 16,
            paddingTop: 16,
            borderTop: "1px solid #ddd",
            textAlign: "center"
          }}
        >
          <button
            onClick={onDelete}
            style={{
              backgroundColor: "#ff4d4f",
              color: "white",
              border: "none",
              padding: "8px 16px",
              borderRadius: "4px",
              cursor: "pointer",
              width: "100%"
            }}
            aria-label={`Delete ${field.label} field`}
          >
            Delete Field
          </button>
        </div>
      </div>
    </div>
  );
}
