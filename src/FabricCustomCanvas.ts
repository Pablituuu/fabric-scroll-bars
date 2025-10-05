import { Canvas } from "fabric";
import type { CanvasOptions } from "fabric";
import { addCanvasEvents, removeCanvasEvents } from "./events";

type SetScrollLeft = (scrollLeft: number) => void;

interface FabricCustomCanvasOptions extends Partial<CanvasOptions> {
  setScrollLeft?: SetScrollLeft;
}

export class FabricCustomCanvas extends Canvas {
  public setScrollLeft?: SetScrollLeft;

  constructor(element: HTMLCanvasElement, options?: FabricCustomCanvasOptions) {
    super(element, options);
    this.initializeEvents();
    this.width = options?.width || 800;
    this.height = options?.height || 600;
    this.backgroundColor = options?.backgroundColor || "#f0f0f0";
    this.setScrollLeft = options?.setScrollLeft;
  }

  public clearAllObjects(): void {
    this.clear();
    this.renderAll();
  }

  private initializeEvents(): void {
    addCanvasEvents(this);
  }

  public renderAll(): void {
    super.renderAll();
  }

  public async dispose(): Promise<boolean> {
    removeCanvasEvents(this);
    return super.dispose();
  }
}
