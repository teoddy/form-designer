export interface FormField {
  id: string;
  fieldKey: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;

  // style
  fontSize: number;
  fontWeight: "normal" | "bold";
  fontStyle: "normal" | "italic";
  color: string;
  background: string;
  textAlign: "left" | "center" | "right";
  wrap?: boolean;
}