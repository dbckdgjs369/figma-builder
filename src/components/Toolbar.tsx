import React from "react";
import "./Toolbar.css";

interface ToolbarProps {
  onAddElement: (type: "text" | "box" | "button" | "image") => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ onAddElement }) => {
  return (
    <div className="toolbar" onClick={(e) => e.stopPropagation()}>
      <h3>요소 추가</h3>
      <div className="toolbar-buttons">
        <button
          className="tool-button"
          onClick={() => onAddElement("text")}
          title="텍스트 추가"
        >
          <span className="tool-icon">T</span>
          <span>텍스트</span>
        </button>
        <button
          className="tool-button"
          onClick={() => onAddElement("box")}
          title="박스 추가"
        >
          <span className="tool-icon">□</span>
          <span>박스</span>
        </button>
        <button
          className="tool-button"
          onClick={() => onAddElement("button")}
          title="버튼 추가"
        >
          <span className="tool-icon">BTN</span>
          <span>버튼</span>
        </button>
        <button
          className="tool-button"
          onClick={() => onAddElement("image")}
          title="이미지 추가"
        >
          <span className="tool-icon">🖼</span>
          <span>이미지</span>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
