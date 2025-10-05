import { FabricCustomCanvas } from "../FabricCustomCanvas";
import {
  addCustomEvent,
  removeCustomEvent,
} from "./custom-events/add-custom-event";

export const addCanvasEvents = (canvas: FabricCustomCanvas) => {
  addCustomEvent(canvas);
};

export const removeCanvasEvents = (canvas: FabricCustomCanvas) => {
  removeCustomEvent(canvas);
};
