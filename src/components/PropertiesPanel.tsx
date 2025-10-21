import React from "react";
import type { Element } from "../types";
import "./PropertiesPanel.css";

interface PropertiesPanelProps {
  element: Element | null;
  onUpdate: (updates: Partial<Element>) => void;
  onDelete: () => void;
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  element,
  onUpdate,
  onDelete,
}) => {
  if (!element) {
    return (
      <div className="properties-panel" onClick={(e) => e.stopPropagation()}>
        <h3>속성</h3>
        <p className="no-selection">요소를 선택하세요</p>
      </div>
    );
  }

  return (
    <div className="properties-panel" onClick={(e) => e.stopPropagation()}>
      <div className="panel-header">
        <h3>속성</h3>
        <button className="delete-button" onClick={onDelete} title="삭제">
          🗑️
        </button>
      </div>

      <div className="property-group">
        <label>타입</label>
        <div className="property-value">{element.type}</div>
      </div>

      {(element.type === "text" || element.type === "button") && (
        <div className="property-group">
          <label>텍스트</label>
          <input
            type="text"
            value={element.content || ""}
            onChange={(e) => onUpdate({ content: e.target.value })}
            placeholder="텍스트 입력"
          />
        </div>
      )}

      <div className="property-group">
        <label>배경색</label>
        <input
          type="color"
          value={element.backgroundColor || "#ffffff"}
          onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
        />
      </div>

      <div className="property-group">
        <label>위치 X</label>
        <input
          type="number"
          value={Math.round(element.x)}
          onChange={(e) => onUpdate({ x: Number(e.target.value) })}
        />
      </div>

      <div className="property-group">
        <label>위치 Y</label>
        <input
          type="number"
          value={Math.round(element.y)}
          onChange={(e) => onUpdate({ y: Number(e.target.value) })}
        />
      </div>

      <div className="property-group">
        <label>너비</label>
        <input
          type="number"
          value={Math.round(element.width)}
          onChange={(e) => onUpdate({ width: Number(e.target.value) })}
          min="10"
        />
      </div>

      <div className="property-group">
        <label>높이</label>
        <input
          type="number"
          value={Math.round(element.height)}
          onChange={(e) => onUpdate({ height: Number(e.target.value) })}
          min="10"
        />
      </div>
    </div>
  );
};

export default PropertiesPanel;
