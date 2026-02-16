// PrintForm.tsx
import { forwardRef } from "react";
import type { FormField } from "./types";

const PrintForm = forwardRef<HTMLDivElement, { fields: FormField[] }>(
  ({ fields }, ref) => (
    <div ref={ref} style={{ width: "210mm", height: "297mm" }}>
      {fields.map(f => (
        <div
          key={f.id}
          style={{
            position: "absolute",
            left: f.x,
            top: f.y,
            width: f.width,
            height: f.height
          }}
        >
          <input style={{ width: "100%", border: "none" }} />
        </div>
      ))}
    </div>
  )
);

export default PrintForm;