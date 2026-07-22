// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

interface CatalogField {
  key: string;
  label: string;
  value: string;
}

interface FieldPaletteProps {
  onAdd: (field: CatalogField) => void;
}

export default function FieldPalette({ onAdd }: FieldPaletteProps) {
  return (
    <div style={{ width: 200, paddingRight: 10 }}>
      <h3 style={{ margin: "0 0 12px 0" }}>Fields</h3>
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
            background: "#fff",
            border: "1px solid #ccc",
            marginBottom: 6,
            padding: 8,
            cursor: "pointer",
            borderRadius: 4,
            fontSize: "14px",
            fontFamily: "inherit"
          }}
          aria-label={`Add ${f.label} field`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
