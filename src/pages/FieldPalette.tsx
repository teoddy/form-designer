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
          draggable
          onClick={() => onAdd(f)}
          onDragEnd={() => onAdd(f)}
          aria-label={`Add ${f.label} field`}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginBottom: 6,
            padding: "6px 10px",
            cursor: "grab"
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}