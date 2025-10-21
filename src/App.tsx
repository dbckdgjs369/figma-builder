import { useState, useEffect } from "react";
import type { Element } from "./types";
import Toolbar from "./components/Toolbar";
import Canvas from "./components/Canvas";
import PropertiesPanel from "./components/PropertiesPanel";
import "./App.css";

function App() {
  const [elements, setElements] = useState<Element[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(
    null
  );
  const [nextId, setNextId] = useState(1);

  // 로컬 스토리지에서 프로젝트 불러오기
  useEffect(() => {
    const savedProject = localStorage.getItem("figma-builder-project");
    if (savedProject) {
      try {
        const { elements: savedElements, nextId: savedNextId } =
          JSON.parse(savedProject);
        setElements(savedElements);
        setNextId(savedNextId);
      } catch (error) {
        console.error("Failed to load project:", error);
      }
    }
  }, []);

  // 프로젝트 자동 저장
  useEffect(() => {
    const saveProject = () => {
      localStorage.setItem(
        "figma-builder-project",
        JSON.stringify({ elements, nextId })
      );
    };

    const timeoutId = setTimeout(saveProject, 500);
    return () => clearTimeout(timeoutId);
  }, [elements, nextId]);

  const handleAddElement = (type: "text" | "box" | "button" | "image") => {
    const newElement: Element = {
      id: `element-${nextId}`,
      type,
      x: 100 + nextId * 20,
      y: 100 + nextId * 20,
      width: type === "text" ? 200 : type === "button" ? 120 : 150,
      height: type === "text" ? 60 : type === "button" ? 40 : 150,
      content: type === "text" ? "새 텍스트" : type === "button" ? "클릭" : "",
      backgroundColor:
        type === "box" ? "rgba(59, 130, 246, 0.1)" : "transparent",
    };

    setElements([...elements, newElement]);
    setSelectedElementId(newElement.id);
    setNextId(nextId + 1);
  };

  const handleElementMove = (id: string, x: number, y: number) => {
    setElements((prevElements) =>
      prevElements.map((el) => (el.id === id ? { ...el, x, y } : el))
    );
  };

  const handleElementResize = (id: string, width: number, height: number) => {
    setElements((prevElements) =>
      prevElements.map((el) => (el.id === id ? { ...el, width, height } : el))
    );
  };

  const handleElementClick = (id: string) => {
    setSelectedElementId(id);
  };

  const handleCanvasClick = () => {
    setSelectedElementId(null);
  };

  const handleElementUpdate = (updates: Partial<Element>) => {
    if (!selectedElementId) return;

    setElements((prevElements) =>
      prevElements.map((el) =>
        el.id === selectedElementId ? { ...el, ...updates } : el
      )
    );
  };

  const handleElementDelete = () => {
    if (!selectedElementId) return;

    setElements((prevElements) =>
      prevElements.filter((el) => el.id !== selectedElementId)
    );
    setSelectedElementId(null);
  };

  const selectedElement =
    elements.find((el) => el.id === selectedElementId) || null;

  return (
    <div className="app">
      <Toolbar onAddElement={handleAddElement} />
      <Canvas
        elements={elements}
        onElementMove={handleElementMove}
        onElementResize={handleElementResize}
        onElementClick={handleElementClick}
        onCanvasClick={handleCanvasClick}
        selectedElementId={selectedElementId}
      />
      <PropertiesPanel
        element={selectedElement}
        onUpdate={handleElementUpdate}
        onDelete={handleElementDelete}
      />
    </div>
  );
}

export default App;
