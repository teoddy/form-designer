// FieldPalette.tsx
import { FIELD_CATALOG } from "./fieldCatalog";

export default function FieldPalette({ onAdd }: any) {
  return (
    <div style={{ width: 200, display: "flex", flexDirection: "column", gap: "4px" }}>
      <h3 style={{ margin: "0 0 6px 0" }}>Fields</h3>
      {FIELD_CATALOG.map(f => (
        <button
          key={f.key}
          draggable
          onDragEnd={() => onAdd(f)}
          onClick={() => onAdd(f)}
          aria-label={`Add ${f.label} field`}
          style={{
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginBottom: 6,
            padding: 8,
            cursor: "grab",
            background: "#fff",
            textAlign: "left",
            fontFamily: "inherit",
            fontSize: "14px",
            transition: "all 0.15s ease-in-out",
            outline: "none"
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#f5f5f5")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
          onFocus={(e) => {
            e.currentTarget.style.background = "#eef6ff";
            e.currentTarget.style.borderColor = "#0056b3";
            e.currentTarget.style.boxShadow = "0 0 0 2px rgba(0, 86, 179, 0.2)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.background = "#fff";
            e.currentTarget.style.borderColor = "#ccc";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
