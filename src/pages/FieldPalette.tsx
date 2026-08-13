// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

export default function FieldPalette({ onAdd }: any) {
  return (
    <div style={{ width: 200 }} aria-label="Field Palette">
      <h3 style={{ margin: "0 0 10px 0" }}>Fields</h3>
      {FIELD_CATALOG.map(f => (
        <button
          key={f.key}
          draggable
          onDragEnd={() => onAdd(f)}
          onClick={() => onAdd(f)}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            border: "1px solid #ccc",
            background: "#fff",
            marginBottom: 6,
            padding: 8,
            cursor: "grab",
            font: "inherit",
            borderRadius: 4,
            outlineColor: "#3b82f6",
          }}
          aria-label={`Add field ${f.label}`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
