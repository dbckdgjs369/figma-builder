import React, { useState, useRef, useEffect } from "react";
import type { Element } from "../types";
import "./DraggableElement.css";

interface DraggableElementProps {
  element: Element;
  onMove: (id: string, x: number, y: number) => void;
  onResize: (id: string, width: number, height: number) => void;
  onClick: (id: string) => void;
  isSelected: boolean;
}

const DraggableElement: React.FC<DraggableElementProps> = ({
  element,
  onMove,
  onResize,
  onClick,
  isSelected,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ width: 0, height: 0, mouseX: 0, mouseY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragOffset.current.x;
        const newY = e.clientY - dragOffset.current.y;
        onMove(element.id, newX, newY);
      } else if (isResizing) {
        const deltaX = e.clientX - resizeStart.current.mouseX;
        const deltaY = e.clientY - resizeStart.current.mouseY;
        const newWidth = Math.max(50, resizeStart.current.width + deltaX);
        const newHeight = Math.max(50, resizeStart.current.height + deltaY);
        onResize(element.id, newWidth, newHeight);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, isResizing, element.id, onMove, onResize]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const rect = elementRef.current?.getBoundingClientRect();
    if (rect) {
      dragOffset.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }

    setIsDragging(true);
    onClick(element.id);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick(element.id);
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    resizeStart.current = {
      width: element.width,
      height: element.height,
      mouseX: e.clientX,
      mouseY: e.clientY,
    };

    setIsResizing(true);
    onClick(element.id);
  };

  const renderContent = () => {
    switch (element.type) {
      case "text":
        return <p className="element-text">{element.content || "텍스트"}</p>;
      case "box":
        return <div className="element-box"></div>;
      case "button":
        return (
          <button className="element-button">
            {element.content || "버튼"}
          </button>
        );
      case "image":
        return (
          <div className="element-image">
            <span>🖼️</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={elementRef}
      className={`draggable-element ${isSelected ? "selected" : ""} ${
        isDragging ? "dragging" : ""
      } ${isResizing ? "resizing" : ""}`}
      style={{
        left: `${element.x}px`,
        top: `${element.y}px`,
        width: `${element.width}px`,
        height: `${element.height}px`,
        backgroundColor: element.backgroundColor,
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      {renderContent()}
      {isSelected && (
        <div
          className="resize-handle"
          onMouseDown={handleResizeMouseDown}
          title="크기 조절"
        />
      )}
    </div>
  );
};

export default DraggableElement;
