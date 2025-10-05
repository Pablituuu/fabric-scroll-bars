import type { TPointerEventInfo } from "fabric";
import { FabricCustomCanvas } from "../../FabricCustomCanvas";
import { ScrollBarHorizontal } from "../../ScrollBarHorizontal";
import { ScrollBarVertical } from "../../ScrollBarVertical";

let scrollBarHorizontal: ScrollBarHorizontal | null = null;
let scrollBarVertical: ScrollBarVertical | null = null;

function checkScrollBarHorizontalVisibility(this: FabricCustomCanvas) {
  const canvas = this;
  const canvasWidth = canvas.width || 800;
  const objects = canvas
    .getObjects("Rect")
    .filter((obj) => obj !== scrollBarHorizontal);

  let maxRightPosition = 0;

  objects.forEach((obj) => {
    const rightPosition = obj.left + obj.width;
    if (rightPosition > maxRightPosition) {
      maxRightPosition = rightPosition;
    }
  });

  const shouldShowScrollBar = maxRightPosition > canvasWidth;

  if (shouldShowScrollBar && !scrollBarHorizontal) {
    const scrollBarHeight = 20;
    const scrollBarY = (canvas.height || 600) - scrollBarHeight;

    const dimensions = calculateScrollBarHorizontalDimensions(canvas);

    scrollBarHorizontal = new ScrollBarHorizontal({
      left: dimensions.position,
      top: scrollBarY - canvas.viewportTransform[5],
      initialTop: scrollBarY,
      width: dimensions.width,
      height: scrollBarHeight,
      canvas,
    });

    canvas.add(scrollBarHorizontal);
    canvas.bringObjectToFront(scrollBarHorizontal);
  } else if (!shouldShowScrollBar && scrollBarHorizontal) {
    canvas.remove(scrollBarHorizontal);
    scrollBarHorizontal = null;
  } else if (shouldShowScrollBar && scrollBarHorizontal) {
    const dimensions = calculateScrollBarHorizontalDimensions(canvas);

    scrollBarHorizontal.set({
      left: dimensions.position,
      width: dimensions.width,
    });
    canvas.bringObjectToFront(scrollBarHorizontal);
    canvas.renderAll();
  }
}

function checkScrollBarVerticalVisibility(this: FabricCustomCanvas) {
  const canvas = this;
  const canvasHeight = canvas.height || 600;
  const objects = canvas
    .getObjects("Rect")
    .filter((obj) => obj !== scrollBarVertical);

  let maxBottomPosition = 0;

  objects.forEach((obj) => {
    const bottomPosition = obj.top + obj.height;
    if (bottomPosition > maxBottomPosition) {
      maxBottomPosition = bottomPosition;
    }
  });

  const shouldShowScrollBar = maxBottomPosition > canvasHeight;

  if (shouldShowScrollBar && !scrollBarVertical) {
    const scrollBarWidth = 20;
    const scrollBarX = (canvas.width || 800) - scrollBarWidth;

    const dimensions = calculateScrollBarVerticalDimensions(canvas);

    scrollBarVertical = new ScrollBarVertical({
      left: scrollBarX - canvas.viewportTransform[4],
      top: dimensions.position,
      width: scrollBarWidth,
      height: dimensions.height,
      initialLeft: scrollBarX,
    });

    canvas.add(scrollBarVertical);
    // Asegurar que la scroll bar vertical esté siempre encima
    canvas.bringObjectToFront(scrollBarVertical);
  } else if (!shouldShowScrollBar && scrollBarVertical) {
    canvas.remove(scrollBarVertical);
    scrollBarVertical = null;
  } else if (shouldShowScrollBar && scrollBarVertical) {
    const dimensions = calculateScrollBarVerticalDimensions(canvas);

    scrollBarVertical.set({
      top: dimensions.position,
      height: dimensions.height,
    });
    // Asegurar que la scroll bar vertical esté siempre encima
    canvas.bringObjectToFront(scrollBarVertical);
    canvas.renderAll();
  }
}

const calculateScrollBarHorizontalDimensions = (canvas: FabricCustomCanvas) => {
  const canvasWidth = canvas.width || 800;
  const objects = canvas
    .getObjects("Rect")
    .filter((obj) => obj !== scrollBarHorizontal);

  let maxRightPosition = 0;
  objects.forEach((obj) => {
    const rightPosition = obj.left + obj.width;
    if (rightPosition > maxRightPosition) {
      maxRightPosition = rightPosition;
    }
  });

  const thumbWidth = Math.max(
    (canvasWidth / maxRightPosition) * canvasWidth,
    20
  );

  const maxScroll = maxRightPosition - canvasWidth + 10;
  const currentScroll = Math.abs(canvas.viewportTransform[4]);
  const scrollRatio =
    maxScroll > 0 ? Math.min(currentScroll / maxScroll, 1) : 0;
  const thumbPosition = scrollRatio * (canvasWidth - thumbWidth);

  const finalPosition = -canvas.viewportTransform[4] + thumbPosition;

  return {
    width: thumbWidth,
    position: finalPosition,
    maxScroll,
    currentScroll,
    scrollRatio,
  };
};

const calculateScrollBarVerticalDimensions = (canvas: FabricCustomCanvas) => {
  const canvasHeight = canvas.height || 600;
  const objects = canvas
    .getObjects("Rect")
    .filter((obj) => obj !== scrollBarVertical);

  let maxBottomPosition = 0;
  objects.forEach((obj) => {
    const bottomPosition = obj.top + obj.height;
    if (bottomPosition > maxBottomPosition) {
      maxBottomPosition = bottomPosition;
    }
  });

  // Calcular el alto del thumb (proporcional al contenido visible vs total)
  const thumbHeight = Math.max(
    (canvasHeight / maxBottomPosition) * canvasHeight,
    20 // Alto mínimo
  );

  // Calcular la posición del thumb basada en el scroll actual
  const maxScroll = maxBottomPosition - canvasHeight + 10;
  const currentScroll = Math.abs(canvas.viewportTransform[5]); // Posición actual del scroll Y
  const scrollRatio =
    maxScroll > 0 ? Math.min(currentScroll / maxScroll, 1) : 0;
  const thumbPosition = scrollRatio * (canvasHeight - thumbHeight);

  const finalPosition = -canvas.viewportTransform[5] + thumbPosition;

  return {
    height: thumbHeight,
    position: finalPosition,
    maxScroll,
    currentScroll,
    scrollRatio,
  };
};

function handleWheel(
  this: FabricCustomCanvas,
  e: TPointerEventInfo<WheelEvent>
) {
  const objects = this.getObjects("Rect").filter(
    (obj) => obj !== scrollBarHorizontal && obj !== scrollBarVertical
  );
  if (objects.length === 0) return;
  const vt = this.viewportTransform;

  let newPosX = vt[4];
  let newPosY = vt[5];
  const SCROLL_MULTIPLIER = 2;

  if (e.e.shiftKey) {
    newPosX = newPosX - e.e.deltaY * SCROLL_MULTIPLIER;
  } else {
    newPosY = newPosY - e.e.deltaY * SCROLL_MULTIPLIER;
    newPosX = newPosX - e.e.deltaX * SCROLL_MULTIPLIER;
  }

  const canvasWidth = this.width || 800;
  if (objects.length > 0) {
    let maxRightPosition = 0;
    objects.forEach((obj) => {
      const rightPosition = obj.left + obj.width;
      if (rightPosition > maxRightPosition) {
        maxRightPosition = rightPosition;
      }
    });
    const scrollExceedsObject = -newPosX > maxRightPosition - canvasWidth;
    if (scrollExceedsObject) {
      newPosX = -(maxRightPosition - canvasWidth + 10);
    }
  }

  const canvasHeight = this.height || 600;
  if (objects.length > 0) {
    let maxBottomPosition = 0;
    objects.forEach((obj) => {
      const bottomPosition = obj.top + obj.height;
      if (bottomPosition > maxBottomPosition) {
        maxBottomPosition = bottomPosition;
      }
    });
    const scrollExceedsObjectVertical =
      -newPosY > maxBottomPosition - canvasHeight;
    if (scrollExceedsObjectVertical) {
      newPosY = -(maxBottomPosition - canvasHeight + 10);
    }
  }

  if (newPosX > 0) {
    newPosX = 0;
  }
  if (newPosY > 0) {
    newPosY = 0;
  }

  vt[4] = newPosX;
  vt[5] = newPosY;

  if (scrollBarHorizontal) {
    const dimensions = calculateScrollBarHorizontalDimensions(this);
    scrollBarHorizontal.set({
      left: dimensions.position,
      width: dimensions.width,
    });
    // Asegurar que la scroll bar horizontal esté siempre encima
    this.bringObjectToFront(scrollBarHorizontal);
    scrollBarHorizontal.setCoords();
    if (scrollBarHorizontal) {
      scrollBarHorizontal.set({
        top: scrollBarHorizontal.initialTop - newPosY,
      });
      scrollBarHorizontal.setCoords();
    }
  }

  if (scrollBarVertical) {
    const dimensions = calculateScrollBarVerticalDimensions(this);
    scrollBarVertical.set({
      top: dimensions.position,
      height: dimensions.height,
    });
    if (scrollBarVertical) {
      scrollBarVertical.set({
        left: scrollBarVertical.initialLeft - newPosX,
      });
      // Asegurar que la scroll bar vertical esté siempre encima
      this.bringObjectToFront(scrollBarVertical);
      scrollBarVertical.setCoords();
    }
    scrollBarVertical.setCoords();
  }

  this.setScrollLeft?.(-newPosX);
  this.requestRenderAll();
}

export const addCustomEvent = (canvas: FabricCustomCanvas) => {
  canvas.on("object:added", checkScrollBarHorizontalVisibility.bind(canvas));
  canvas.on("object:removed", checkScrollBarHorizontalVisibility.bind(canvas));
  canvas.on("object:modified", checkScrollBarHorizontalVisibility.bind(canvas));

  canvas.on("object:added", checkScrollBarVerticalVisibility.bind(canvas));
  canvas.on("object:removed", checkScrollBarVerticalVisibility.bind(canvas));
  canvas.on("object:modified", checkScrollBarVerticalVisibility.bind(canvas));
  canvas.on("mouse:wheel", handleWheel.bind(canvas));
};

export const removeCustomEvent = (canvas: FabricCustomCanvas) => {
  canvas.off("object:added", checkScrollBarHorizontalVisibility.bind(canvas));
  canvas.off("object:removed", checkScrollBarHorizontalVisibility.bind(canvas));
  canvas.off(
    "object:modified",
    checkScrollBarHorizontalVisibility.bind(canvas)
  );

  canvas.off("object:added", checkScrollBarVerticalVisibility.bind(canvas));
  canvas.off("object:removed", checkScrollBarVerticalVisibility.bind(canvas));
  canvas.off("object:modified", checkScrollBarVerticalVisibility.bind(canvas));
  canvas.off("object:moving", checkScrollBarVerticalVisibility.bind(canvas));
  canvas.off("mouse:wheel", handleWheel.bind(canvas));
};
