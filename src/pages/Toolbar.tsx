// Toolbar.tsx
export default function Toolbar({ addField }: { addField: (type: string, label?: string) => void }) {
  return (
    <div>
      <div style={{ marginBottom: 8 }}>
        <strong>Predefined Fields:</strong>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={() => addField("date", "PAGE DATE")}>PAGE DATE</button>
        <button onClick={() => addField("text", "CLIENT NAME")}>CLIENT NAME</button>
        <button onClick={() => addField("text", "BOOKING NUMBER")}>BOOKING NUMBER</button>
        <button onClick={() => addField("number", "AMOUNT IN PESO")}>AMOUNT IN PESO</button>
        <button onClick={() => addField("text", "ADDRESS")}>ADDRESS</button>
        <button onClick={() => addField("text", "TIN NUMBER")}>TIN NUMBER</button>
        <button onClick={() => addField("text", "SIGNATORIES")}>SIGNATORIES</button>
      </div>

      <div style={{ marginTop: 12 }}>
        <strong>Generic Fields:</strong>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button onClick={() => addField("text")}>Text</button>
        <button onClick={() => addField("date")}>Date</button>
        <button onClick={() => addField("checkbox")}>Checkbox</button>
      </div>
    </div>
  );
}
