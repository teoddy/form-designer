import { useState, useRef } from "react";
import * as ReactToPrintNS from "react-to-print";
import type { ComponentType } from "react";
import FieldPalette from "./pages/FieldPalette";
import PropertyPalette from "./pages/PropertyPalette";
import Designer from "./pages/Designer";
import FinalForm from "./pages/FinalForm";

export default function App() {
  const [fields, setFields] = useState<any[]>([]);
  const [mode, setMode] = useState<"design" | "preview">("design");
  const [selected, setSelected] = useState<string | null>(null);
  const printRef = useRef<any>(null);

  // react-to-print might be emitted as a namespace with a default property depending on bundler interop.
  const ReactToPrintComponent = ((ReactToPrintNS as any).default ?? ReactToPrintNS) as ComponentType<any> | undefined;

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

  const updateSelected = (data: any) => {
    setFields(f =>
      f.map(x => (x.id === selected ? { ...x, ...data } : x))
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
          {/* <ReactToPrintComponent
            trigger={() => <button>Export PDF</button>}
            content={() => printRef.current}
          /> */}

          <div style={{ marginTop: 20 }}>
            <FinalForm ref={printRef} layout={fields} data={data} />
          </div>
        </>
      )}
    </div>
  );
}