// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

export default function FieldPalette({ onAdd }: any) {
  return (
    <div style={{ width: 200 }}>
      <h3>Fields</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {FIELD_CATALOG.map(f => (
          <button
            key={f.key}
            draggable
            onDragEnd={() => onAdd(f)}
            onClick={() => onAdd(f)}
            style={{
              border: "1px solid #ccc",
              background: "#fff",
              padding: 6,
              textAlign: "left",
              cursor: "grab",
              width: "100%",
              fontSize: "14px",
              fontFamily: "inherit"
            }}
            aria-label={`Add field ${f.label}`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
