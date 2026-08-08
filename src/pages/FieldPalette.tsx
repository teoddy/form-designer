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
          onDragEnd={() => onAdd(f)}
          onClick={() => onAdd(f)}
          aria-label={`Add field ${f.label}`}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            background: "none",
            border: "1px solid #ccc",
            marginBottom: 6,
            padding: 6,
            cursor: "grab",
            fontFamily: "inherit",
            fontSize: "inherit"
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
