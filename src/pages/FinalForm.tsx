// FinalForm.tsx
import React, { forwardRef } from "react";

const FinalForm = forwardRef<HTMLDivElement, { layout: any[]; data: any }>(
  ({ layout = [], data = {} }, ref) => {
    const getDataForField = (f: any) => {
      const key = (f.value ?? f.label ?? "").toString().toLowerCase().replace(/\s+/g, "_");
      console.log(data, key)
      return data[key] ?? "";
    };

    return (
      <div ref={ref} style={{ position: "relative", width: "210mm", height: "297mm" }}>
        {layout.map((f: any) => (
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
              whiteSpace: "nowrap",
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