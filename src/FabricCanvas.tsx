import { useEffect, useRef, useState } from "react";
import { FabricCustomCanvas } from "./FabricCustomCanvas";
import { Rect } from "fabric";

interface FabricCanvasProps {
  width?: number;
  height?: number;
}

const FabricCanvas: React.FC<FabricCanvasProps> = ({
  width = 800,
  height = 600,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<FabricCustomCanvas | null>(null);
  const [scrollLeft, setScrollLeft] = useState<number>(0);
  const [rectWidth, setRectWidth] = useState<number>(40);
  const [rectHeight, setRectHeight] = useState<number>(40);
  const [rectLeft, setRectLeft] = useState<number>(width + 50);
  const [rectTop, setRectTop] = useState<number>(height / 2);

  useEffect(() => {
    // console.log(scrollLeft);
  }, [scrollLeft]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCustomCanvas(canvasRef.current, {
      width,
      height,
      backgroundColor: "#f0f0f0",
      setScrollLeft: setScrollLeft,
    });

    fabricCanvasRef.current = canvas;

    canvas.renderAll();

    return () => {
      canvas.dispose();
    };
  }, [width, height]);

  const addObject = () => {
    if (!fabricCanvasRef.current) return;

    const canvas = fabricCanvasRef.current;

    // Crear rectángulo con posición personalizada
    const rect = new Rect({
      left: rectLeft, // Posición X definida por el usuario
      top: rectTop, // Posición Y definida por el usuario
      width: rectWidth,
      height: rectHeight,
      fill: "#3498db",
      stroke: "#2980b9",
      strokeWidth: 2,
      rx: 5,
      ry: 5,
      selectable: true,
      evented: true,
    });

    canvas.add(rect);
    canvas.renderAll();
  };

  const removeSelectedObject = () => {
    if (!fabricCanvasRef.current) return;

    const canvas = fabricCanvasRef.current;
    const activeObject = canvas.getActiveObject();

    if (activeObject) {
      canvas.remove(activeObject);
      canvas.renderAll();
    }
  };

  return (
    <div className="fabric-canvas-container">
      <div className="canvas-controls">
        <div className="input-group">
          <label
            htmlFor="rectWidth"
            style={{ marginRight: "10px", color: "black" }}
          >
            Ancho:
          </label>
          <input
            id="rectWidth"
            type="number"
            value={rectWidth}
            onChange={(e) => setRectWidth(Number(e.target.value))}
            min="10"
            max="200"
          />
        </div>
        <div className="input-group">
          <label
            htmlFor="rectHeight"
            style={{ marginRight: "10px", color: "black" }}
          >
            Alto:
          </label>
          <input
            id="rectHeight"
            type="number"
            value={rectHeight}
            onChange={(e) => setRectHeight(Number(e.target.value))}
            min="10"
            max="200"
          />
        </div>
        <div className="input-group">
          <label
            htmlFor="rectLeft"
            style={{ marginRight: "10px", color: "black" }}
          >
            Posición X:
          </label>
          <input
            id="rectLeft"
            type="number"
            value={rectLeft}
            onChange={(e) => setRectLeft(Number(e.target.value))}
            min="-500"
            max="1500"
          />
        </div>
        <div className="input-group">
          <label
            htmlFor="rectTop"
            style={{ marginRight: "10px", color: "black" }}
          >
            Posición Y:
          </label>
          <input
            id="rectTop"
            type="number"
            value={rectTop}
            onChange={(e) => setRectTop(Number(e.target.value))}
            min="-500"
            max="1000"
          />
        </div>
        <button onClick={addObject} className="add-object-btn">
          Agregar Rectángulo
        </button>
        <button onClick={removeSelectedObject} className="remove-object-btn">
          Eliminar Seleccionado
        </button>
      </div>
      <canvas ref={canvasRef} />
      <p className="canvas-instructions">
        Define las dimensiones (ancho y alto) y posición (X e Y) del rectángulo,
        luego haz clic en "Agregar Rectángulo". Selecciona un objeto y haz clic
        en "Eliminar Seleccionado" para borrarlo. ¡Puedes arrastrar,
        redimensionar y rotar objetos!
      </p>
    </div>
  );
};

export default FabricCanvas;
