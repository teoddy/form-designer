// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

interface FieldCatalogItem {
  key: string;
  label: string;
  value: string;
}

interface FieldPaletteProps {
  onAdd: (field: FieldCatalogItem) => void;
}

export default function FieldPalette({ onAdd }: FieldPaletteProps) {
  return (
    <div style={{ width: 200 }}>
      <h3>Fields</h3>
      {FIELD_CATALOG.map((f) => (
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
            border: "1px solid #ccc",
            marginBottom: 6,
            padding: 6,
            cursor: "grab",
            background: "#fff",
            borderRadius: 4,
            fontSize: "14px"
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}