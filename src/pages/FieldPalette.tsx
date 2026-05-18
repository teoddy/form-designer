// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

interface FieldPaletteProps {
  onAdd: (field: { key: string, label: string }) => void;
}

export default function FieldPalette({ onAdd }: FieldPaletteProps) {
  return (
    <div style={{ width: 200 }}>
      <h3>Fields</h3>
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
            marginBottom: 6,
            padding: 6,
            cursor: "grab",
            textAlign: "left",
            backgroundColor: "white",
            color: "black"
          }}
          aria-label={`Add ${f.label} field`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
