import { useState, type PointerEvent, type ReactNode } from 'react';

interface SwipeCardProps {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  children: ReactNode;
  threshold?: number;
}

export function SwipeCard({
  onSwipeLeft,
  onSwipeRight,
  children,
  threshold = 90,
}: SwipeCardProps) {
  const [startX, setStartX] = useState<number | null>(null);
  const [offsetX, setOffsetX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setStartX(e.clientX);
    setDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging || startX === null) return;
    setOffsetX(e.clientX - startX);
  };

  const finishDrag = () => {
    if (!dragging) return;
    setDragging(false);

    if (offsetX > threshold) {
      onSwipeRight();
    } else if (offsetX < -threshold) {
      onSwipeLeft();
    }

    setStartX(null);
    setOffsetX(0);
  };

  const rotation = offsetX * 0.06;

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      style={{
        transform: `translateX(${offsetX}px) rotate(${rotation}deg)`,
        transition: dragging ? 'none' : 'transform 200ms ease-out',
      }}
      className="touch-none select-none cursor-grab active:cursor-grabbing"
    >
      {children}
    </div>
  );
}