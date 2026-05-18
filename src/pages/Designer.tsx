// Designer.tsx
import React, { useState, useEffect, useRef } from "react";
import { Rnd } from "react-rnd";
import { v4 as uuid } from "uuid";
import FieldPalette from "./FieldPalette"
import PropertyPalette from "./PropertyPalette";
import type { FormField } from "./types";

interface DesignerProps {
  fields: FormField[];
  setFields: React.Dispatch<React.SetStateAction<FormField[]>>;
  selected: string | null;
  setSelected: React.Dispatch<React.SetStateAction<string | null>>;
  selectedField: FormField | undefined;
  updateSelected: (data: Partial<FormField>) => void;
}

export default function Designer({ fields, setFields, selected, setSelected, selectedField, updateSelected }: DesignerProps) {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    fieldId?: string | null;
  }>({ visible: false, x: 0, y: 0, fieldId: null });

  useEffect(() => {
    const handleGlobalClick = () => {
      setContextMenu((prev) => (prev.visible ? { ...prev, visible: false } : prev));
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContextMenu((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("click", handleGlobalClick);
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleContextMenu = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = canvasRef.current?.getBoundingClientRect();
    const x = rect ? e.clientX - rect.left : e.clientX;
    const y = rect ? e.clientY - rect.top : e.clientY;
    setContextMenu({ visible: true, x, y, fieldId: id });
  };

  const handleDelete = (id?: string | null) => {
    const targetId = id || contextMenu.fieldId;
    if (!targetId) return;

    const fieldToDelete = fields.find((f) => f.id === targetId);
    const label = fieldToDelete?.label || "this field";

    if (window.confirm(`Are you sure you want to delete ${label}?`)) {
      setFields((prev) => prev.filter((x) => x.id !== targetId));
      if (setSelected) setSelected((s) => (s === targetId ? null : s));
      setContextMenu((prev) => ({ ...prev, visible: false, fieldId: null }));
    }
  };
  const onAdd = (field: { key: string, label: string }) => {
    setFields((prev) => [
      ...prev,
      {
        id: uuid(),
        fieldKey: field.key,
        label: field.label,
        x: 100,
        y: 100,
        width: 200,
        height: 30,
        fontSize: 14,
        fontWeight: "normal",
        fontStyle: "normal",
        color: "#000000",
        background: "transparent",
        textAlign: "left"
      }
    ]);
  };

  return (
    <div style={{ display: "flex" }}>
      <FieldPalette onAdd={onAdd} />
      <PropertyPalette
        field={selectedField}
        update={updateSelected}
        onDelete={() => handleDelete(selected)}
      />

      <div
        style={{
          width: 900,
          height: 1200,
          position: "relative",
          border: "1px solid black",
          background: "url('/preprinted.png') no-repeat",
          backgroundSize: "cover"
        }}
        ref={canvasRef}
        onMouseDown={(e) => {
          if (e.target === canvasRef.current) setSelected(null);
        }}
      >
        {fields.map((f) => (
          <Rnd
            key={f.id}
            size={{ width: f.width, height: f.height }}
            position={{ x: f.x, y: f.y }}
            onDragStop={(_e, d) =>
              setFields((prev) =>
                prev.map((x) =>
                  x.id === f.id ? { ...x, x: d.x, y: d.y } : x
                )
              )
            }
            onResizeStop={(_e, _dir, ref, _delta, pos) =>
              setFields((prev) =>
                prev.map((x) =>
                  x.id === f.id
                    ? {
                      ...x,
                      width: ref.offsetWidth,
                      height: ref.offsetHeight,
                      x: pos.x,
                      y: pos.y
                    }
                    : x
                )
              )
            }
          >
            <div
              onContextMenu={(e) => handleContextMenu(e, f.id)}
              onMouseDown={() => setSelected && setSelected(f.id)}
              style={{
                border: selected === f.id ? "2px solid blue" : "1px dashed #000",
                fontSize: f.fontSize,
                fontWeight: f.fontWeight,
                fontStyle: f.fontStyle,
                color: f.color,
                background: f.background,
                textAlign: f.textAlign,
                whiteSpace: f.wrap ? "normal" : "nowrap",
                userSelect: "none",
              }}
            >
              {f.label}
            </div>
          </Rnd>
        ))}

        {contextMenu.visible && (
          <div
            style={{
              position: "absolute",
              left: contextMenu.x,
              top: contextMenu.y,
              background: "#fff",
              border: "1px solid #ccc",
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              zIndex: 9999,
              minWidth: 100
            }}
            onContextMenu={(e) => e.preventDefault()}
          >
            <div onClick={() => handleDelete()} style={{ padding: 8, cursor: "pointer" }}>
              Delete
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
