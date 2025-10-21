import React from "react";
import type { Element } from "../types";
import DraggableElement from "./DraggableElement";
import "./Canvas.css";

interface CanvasProps {
  elements: Element[];
  onElementMove: (id: string, x: number, y: number) => void;
  onElementResize: (id: string, width: number, height: number) => void;
  onElementClick: (id: string) => void;
  onCanvasClick: () => void;
  selectedElementId: string | null;
}

const Canvas: React.FC<CanvasProps> = ({
  elements,
  onElementMove,
  onElementResize,
  onElementClick,
  onCanvasClick,
  selectedElementId,
}) => {
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (
      e.target === e.currentTarget ||
      (e.target as HTMLElement).classList.contains("canvas-grid")
    ) {
      onCanvasClick();
    }
  };

  return (
    <div className="canvas" onClick={handleCanvasClick}>
      <div className="canvas-grid">
        {elements.map((element) => (
          <DraggableElement
            key={element.id}
            element={element}
            onMove={onElementMove}
            onResize={onElementResize}
            onClick={onElementClick}
            isSelected={selectedElementId === element.id}
          />
        ))}
      </div>
    </div>
  );
};

export default Canvas;
