// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

export default function FieldPalette({ onAdd }: any) {
  return (
    <div style={{ width: 200 }}>
      <h3>Fields</h3>
      {FIELD_CATALOG.map(f => (
        <button
          key={f.key}
          type="button"
          aria-label={`Add ${f.label} field`}
          draggable
          onClick={() => onAdd(f)}
          onDragEnd={() => onAdd(f)}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            background: "none",
            border: "1px solid #ccc",
            borderRadius: 4,
            marginBottom: 6,
            padding: 6,
            cursor: "grab",
            font: "inherit"
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
