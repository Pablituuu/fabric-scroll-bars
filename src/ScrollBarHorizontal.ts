import { FabricObject, Rect, type RectProps } from "fabric";
import type { FabricCustomCanvas } from "./FabricCustomCanvas";
import { ScrollBarVertical } from "./ScrollBarVertical";

interface ScrollBarHorizontalProps extends Partial<RectProps> {
  initialTop: number;
}

export class ScrollBarHorizontal extends Rect {
  public initialTop: number = 0;
  constructor(options?: ScrollBarHorizontalProps) {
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
      lockMovementY: true,
      lockMovementX: false,
      top: options?.top || 0,
      initialTop: options?.initialTop || 0,
      ...options,
    });
    this.initialTop = options?.initialTop || 0;
    this.on("moving", (event) => {
      const canvas = this.canvas as FabricCustomCanvas;
      if (!canvas) return;

      const deltaX = (event.e as MouseEvent).movementX || 0;

      if (deltaX + this.left < 0) {
        this.set({ left: 0 });
        this.setCoords();
        canvas.viewportTransform[4] = 0;
        canvas.requestRenderAll();
        return;
      }
      const canvasWidth = canvas.width || 800;
      const objects = canvas.getObjects("Rect").filter((obj: FabricObject) => {
        if (
          obj instanceof ScrollBarVertical ||
          obj instanceof ScrollBarHorizontal
        ) {
          return false;
        }
        return true;
      });

      let maxRightPosition = 0;
      objects.forEach((obj: FabricObject) => {
        const rightPosition = obj.left + obj.width;
        if (rightPosition > maxRightPosition) {
          maxRightPosition = rightPosition;
        }
      });

      const maxScroll = maxRightPosition - canvasWidth + 10;

      const thumbWidth = Math.max(
        (canvasWidth / maxRightPosition) * canvasWidth,
        20
      );

      const thumbMovementRange = canvasWidth - thumbWidth;

      if (canvas.viewportTransform && maxScroll > 0 && thumbMovementRange > 0) {
        const scrollPerPixel = maxScroll / thumbMovementRange;

        const scrollDelta = deltaX * scrollPerPixel;
        canvas.viewportTransform[4] -= scrollDelta;

        if (canvas.viewportTransform[4] > 0) {
          canvas.viewportTransform[4] = 0;
        }

        if (canvas.viewportTransform[4] < -maxScroll) {
          canvas.viewportTransform[4] = -maxScroll;
        }
        const findVerticalScroll = canvas
          .getObjects()
          .find((obj: FabricObject) => obj instanceof ScrollBarVertical);
        if (findVerticalScroll) {
          findVerticalScroll.set({
            left: findVerticalScroll.initialLeft - canvas.viewportTransform[4],
          });
          findVerticalScroll.setCoords();
        }

        canvas.setScrollLeft?.(-canvas.viewportTransform[4]);

        const currentScroll = Math.abs(canvas.viewportTransform[4]);
        const scrollRatio = Math.min(currentScroll / maxScroll, 1);
        const thumbPosition = scrollRatio * thumbMovementRange;
        const finalPosition = -canvas.viewportTransform[4] + thumbPosition;

        this.set({ left: finalPosition });
        this.setCoords();

        canvas.requestRenderAll();
      }
    });
  }
}
