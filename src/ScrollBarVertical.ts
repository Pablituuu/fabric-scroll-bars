import { FabricObject, Rect, type RectProps } from "fabric";
import type { FabricCustomCanvas } from "./FabricCustomCanvas";
import { ScrollBarHorizontal } from "./ScrollBarHorizontal";

interface ScrollBarVerticalProps extends Partial<RectProps> {
  initialLeft: number;
}

export class ScrollBarVertical extends Rect {
  public initialLeft: number = 0;
  constructor(options?: ScrollBarVerticalProps) {
    super({
      fill: "rgba(255, 255, 255, 0.5)", // Fondo transparente con opacidad 0.5
      stroke: "#000000", // Borde negro
      strokeWidth: 2, // Grosor del borde
      rx: 10,
      ry: 10,
      selectable: true,
      evented: true,
      hasControls: false,
      hasBorders: false,
      lockMovementY: false, // Permitir movimiento en eje Y
      lockMovementX: true, // Bloquear movimiento en eje X
      left: options?.left || 0,
      ...options,
    });
    this.initialLeft = options?.initialLeft || 0;
    this.on("moving", (event) => {
      const canvas = this.canvas as FabricCustomCanvas;
      if (!canvas) return;

      const deltaY = (event.e as MouseEvent).movementY || 0;

      if (deltaY + this.top < 0) {
        this.set({ top: 0 });
        this.setCoords();
        canvas.viewportTransform[5] = 0;
        canvas.requestRenderAll();
        return;
      }
      const canvasHeight = canvas.height || 600;
      const objects = canvas.getObjects("Rect").filter((obj: FabricObject) => {
        if (
          obj instanceof ScrollBarHorizontal ||
          obj instanceof ScrollBarVertical
        ) {
          return false;
        }
        return true;
      });

      let maxBottomPosition = 0;
      objects.forEach((obj: FabricObject) => {
        const bottomPosition = obj.top + obj.height;
        if (bottomPosition > maxBottomPosition) {
          maxBottomPosition = bottomPosition;
        }
      });

      const maxScroll = maxBottomPosition - canvasHeight + 10;

      const thumbHeight = Math.max(
        (canvasHeight / maxBottomPosition) * canvasHeight,
        20
      );

      const thumbMovementRange = canvasHeight - thumbHeight;

      if (canvas.viewportTransform && maxScroll > 0 && thumbMovementRange > 0) {
        const scrollPerPixel = maxScroll / thumbMovementRange;

        const scrollDelta = deltaY * scrollPerPixel;
        canvas.viewportTransform[5] -= scrollDelta;

        if (canvas.viewportTransform[5] > 0) {
          canvas.viewportTransform[5] = 0;
        }

        if (canvas.viewportTransform[5] < -maxScroll) {
          canvas.viewportTransform[5] = -maxScroll;
        }
        const findHorizontalScroll = canvas
          .getObjects()
          .find((obj: FabricObject) => obj instanceof ScrollBarHorizontal);
        if (findHorizontalScroll) {
          findHorizontalScroll.set({
            top: findHorizontalScroll.initialTop - canvas.viewportTransform[5],
          });
          findHorizontalScroll.setCoords();
        }

        const currentScroll = Math.abs(canvas.viewportTransform[5]);
        const scrollRatio = Math.min(currentScroll / maxScroll, 1);
        const thumbPosition = scrollRatio * thumbMovementRange;
        const finalPosition = -canvas.viewportTransform[5] + thumbPosition;

        this.set({ top: finalPosition });
        this.setCoords();

        canvas.requestRenderAll();
      }
    });
  }
}
