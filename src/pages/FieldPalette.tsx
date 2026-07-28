// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

export default function FieldPalette({ onAdd }: any) {
  return (
    <div style={{ width: 200, paddingRight: 10 }}>
      <h3 style={{ margin: "0 0 10px 0" }}>Fields</h3>
      {FIELD_CATALOG.map(f => (
        <button
          key={f.key}
          draggable
          onDragEnd={() => onAdd(f)}
          onClick={() => onAdd(f)}
          type="button"
          aria-label={`Add ${f.label} field`}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            background: "#f9f9f9",
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginBottom: 6,
            padding: 8,
            cursor: "grab",
            fontSize: "14px",
            fontWeight: "500"
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
