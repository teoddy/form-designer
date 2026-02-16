// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

export default function FieldPalette({ onAdd }: any) {
  return (
    <div style={{ width: 200 }}>
      <h3>Fields</h3>
      {FIELD_CATALOG.map(f => (
        <div
          key={f.key}
          draggable
          onDragEnd={() => onAdd(f)}
          style={{
            border: "1px solid #ccc",
            marginBottom: 6,
            padding: 6,
            cursor: "grab"
          }}
        >
          {f.label}
        </div>
      ))}
    </div>
  );
}