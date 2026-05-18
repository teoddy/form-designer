import { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import Designer from "./pages/Designer";
import FinalForm from "./pages/FinalForm";
import type { FormField } from "./pages/types";

export default function App() {
  const [fields, setFields] = useState<FormField[]>([]);
  const [mode, setMode] = useState<"design" | "preview">("design");
  const [selected, setSelected] = useState<string | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
  });

  // Example real data
  const data = {
    page_date: "Feb 16, 2026",
    client_name: "Juan Dela Cruz",
    address: "blk 14 lot 45 brgy n. virata gma cavite",
    booking_number: "BK-2026-0012",
    amount_in_peso: "₱125,000.00",
    tin_number: "123-456-789",
    signatories: "Maria Santos"
  };

  const selectedField = fields.find(f => f.id === selected);

  const updateSelected = (data: Partial<FormField>) => {
    setFields(f =>
      f.map(x => (x.id === selected ? { ...x, ...data } : x) as FormField)
    );
  };

  const saveLayout = () => {
    localStorage.setItem("layout", JSON.stringify(fields));
    alert("Layout saved");
  };

  const loadLayout = () => {
    const data = localStorage.getItem("layout");
    if (data) setFields(JSON.parse(data));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Preprinted Form Designer</h2>

      <div style={{ marginBottom: 10 }}>
        <button onClick={() => setMode("design")}>Design</button>
        <button onClick={() => setMode("preview")}>Preview</button>
        <button onClick={saveLayout}>Save</button>
        <button onClick={loadLayout}>Load</button>
      </div>

      {mode === "design" && (

        <Designer
          fields={fields}
          setFields={setFields}
          selected={selected}
          setSelected={setSelected}          
          selectedField={selectedField}
          updateSelected={updateSelected}
        />
      )}
 




      {mode === "preview" && (
        <>
          <button onClick={() => handlePrint()}>Export PDF</button>

          <div style={{ marginTop: 20 }}>
            <FinalForm ref={printRef} layout={fields} data={data} />
          </div>
        </>
      )}
    </div>
  );
}