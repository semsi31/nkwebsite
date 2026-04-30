import { type PointerEventHandler, useRef, useState } from "react";

type SwipeDirection = "horizontal" | "vertical" | null;

type UseCatalogSwipeOptions = {
  canGoNext: boolean;
  canGoPrevious: boolean;
  disabled?: boolean;
  maxDragOffset?: number;
  onNext: () => void;
  onPrevious: () => void;
  thresholdPx: number;
  thresholdRatio?: number;
};

type SwipeState = {
  pointerId: number;
  startX: number;
  startY: number;
  threshold: number;
};

export function useCatalogSwipe({
  canGoNext,
  canGoPrevious,
  disabled = false,
  maxDragOffset = 24,
  onNext,
  onPrevious,
  thresholdPx,
  thresholdRatio = 0
}: UseCatalogSwipeOptions) {
  const swipeStateRef = useRef<SwipeState | null>(null);
  const directionRef = useRef<SwipeDirection>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  function resetSwipe() {
    swipeStateRef.current = null;
    directionRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
  }

  const onPointerDown: PointerEventHandler<HTMLElement> = (event) => {
    if (disabled || (event.pointerType === "mouse" && event.button !== 0)) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const ratioThreshold = rect.width * thresholdRatio;

    swipeStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      threshold: Math.max(thresholdPx, ratioThreshold)
    };
    directionRef.current = null;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove: PointerEventHandler<HTMLElement> = (event) => {
    const swipeState = swipeStateRef.current;

    if (!swipeState || swipeState.pointerId !== event.pointerId || disabled) {
      return;
    }

    const diffX = event.clientX - swipeState.startX;
    const diffY = event.clientY - swipeState.startY;
    const absX = Math.abs(diffX);
    const absY = Math.abs(diffY);

    if (!directionRef.current && (absX > 8 || absY > 8)) {
      directionRef.current = absX > absY * 1.25 ? "horizontal" : "vertical";
    }

    if (directionRef.current === "vertical") {
      setDragOffset(0);
      return;
    }

    if (directionRef.current === "horizontal") {
      event.preventDefault();
      const dampedOffset = Math.max(Math.min(diffX * 0.18, maxDragOffset), -maxDragOffset);
      setDragOffset(dampedOffset);
    }
  };

  const onPointerUp: PointerEventHandler<HTMLElement> = (event) => {
    const swipeState = swipeStateRef.current;

    if (!swipeState || swipeState.pointerId !== event.pointerId) {
      resetSwipe();
      return;
    }

    const diffX = event.clientX - swipeState.startX;
    const shouldNavigate = directionRef.current === "horizontal" && Math.abs(diffX) >= swipeState.threshold;

    if (shouldNavigate) {
      if (diffX < 0 && canGoNext) {
        onNext();
      } else if (diffX > 0 && canGoPrevious) {
        onPrevious();
      }
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    resetSwipe();
  };

  const onPointerCancel: PointerEventHandler<HTMLElement> = (event) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    resetSwipe();
  };

  return {
    bind: {
      onPointerCancel,
      onPointerDown,
      onPointerMove,
      onPointerUp
    },
    dragOffset,
    isDragging
  };
}
