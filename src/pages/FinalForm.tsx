// FinalForm.tsx
import { forwardRef } from "react";
import type { FormField } from "./types";

interface FinalFormProps {
  layout: FormField[];
  data: Record<string, string>;
}

const FinalForm = forwardRef<HTMLDivElement, FinalFormProps>(
  ({ layout = [], data = {} }, ref) => {
    const getDataForField = (f: FormField) => {
      const key = (f.label ?? "").toString().toLowerCase().replace(/\s+/g, "_");
      return data[key] ?? "";
    };

    return (
      <div ref={ref} style={{ position: "relative", width: "210mm", height: "297mm" }}>
        {layout.map((f) => (
          <div
            key={f.id}
            style={{
              position: "absolute",
              left: f.x,
              top: f.y,
              width: f.width,
              height: f.height,
              fontSize: f.fontSize ?? undefined,
              fontWeight: f.fontWeight ?? undefined,
              fontStyle: f.fontStyle ?? undefined,
              color: f.color ?? undefined,
              background: f.background ?? undefined,
              textAlign: f.textAlign ?? undefined,
              display: "flex",
              alignItems: "center",
              justifyContent: f.textAlign === "center" ? "center" : f.textAlign === "right" ? "flex-end" : "flex-start",
              overflow: "hidden",
              whiteSpace: f.wrap ? "normal" : "nowrap",
              pointerEvents: "none"
            }}
          >
            {getDataForField(f)}
          </div>
        ))}
      </div>
    );
  }
);

export default FinalForm;
