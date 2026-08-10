// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

export default function FieldPalette({ onAdd }: any) {
  return (
    <div style={{ width: 200, paddingRight: 10 }}>
      <h3 style={{ marginTop: 0 }}>Fields</h3>
      {FIELD_CATALOG.map(f => (
        <button
          key={f.key}
          draggable
          onDragEnd={() => onAdd(f)}
          onClick={() => onAdd(f)}
          style={{
            display: "block",
            width: "100%",
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginBottom: 6,
            padding: "8px 12px",
            cursor: "grab",
            background: "#fff",
            textAlign: "left",
            fontSize: "13px",
            fontWeight: "500",
            boxShadow: "0 1px 2px rgba(0,0,0,0.05)"
          }}
          aria-label={`Add ${f.label} field`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
