export interface Element {
  id: string;
  type: "text" | "box" | "button" | "image";
  x: number;
  y: number;
  width: number;
  height: number;
  content?: string;
  backgroundColor?: string;
}

export interface DragState {
  isDragging: boolean;
  elementId: string | null;
  offsetX: number;
  offsetY: number;
}
