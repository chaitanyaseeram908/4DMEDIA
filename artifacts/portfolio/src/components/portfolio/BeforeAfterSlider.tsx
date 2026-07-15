import React, { useRef, useState, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title?: string;
}

export function BeforeAfterSlider({ beforeImage, afterImage, title }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: MouseEvent) => { if (!isDragging) return; handleMove(e.clientX); };
  const handleTouchMove = (e: TouchEvent) => { if (!isDragging) return; handleMove(e.touches[0].clientX); };
  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove, { passive: true });
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="relative w-full aspect-video overflow-hidden rounded-2xl bg-muted/20 select-none cursor-ew-resize shadow-2xl"
        onMouseDown={(e) => { setIsDragging(true); handleMove(e.clientX); }}
        onTouchStart={(e) => { setIsDragging(true); handleMove(e.touches[0].clientX); }}
      >
        {/* AFTER image (base layer) */}
        <img src={afterImage} alt="After" className="absolute inset-0 w-full h-full object-cover pointer-events-none" draggable={false} />

        {/* BEFORE image (clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img src={beforeImage} alt="Before" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        </div>

        {/* BEFORE label — coral/red */}
        <div
          className="absolute top-4 left-4 pointer-events-none z-10 transition-opacity duration-300"
          style={{ opacity: sliderPosition > 12 ? 1 : 0 }}
        >
          <span className="text-white text-xs font-black tracking-[0.2em] px-3 py-1.5 rounded-full shadow-lg"
            style={{ background: 'rgba(220, 60, 60, 0.92)', backdropFilter: 'blur(4px)' }}>
            BEFORE
          </span>
        </div>

        {/* AFTER label — orange/yellow gradient */}
        <div
          className="absolute top-4 right-4 pointer-events-none z-10 transition-opacity duration-300"
          style={{ opacity: sliderPosition < 88 ? 1 : 0 }}
        >
          <span className="text-white text-xs font-black tracking-[0.2em] px-3 py-1.5 rounded-full shadow-lg"
            style={{ background: 'linear-gradient(135deg, #f97316, #eab308)', backdropFilter: 'blur(4px)' }}>
            AFTER
          </span>
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/90 pointer-events-none z-20 shadow-[0_0_12px_rgba(255,255,255,0.8)]"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          {/* Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center border-2 border-white/30"
            style={{ boxShadow: '0 0 20px rgba(249,115,22,0.5), 0 4px 20px rgba(0,0,0,0.4)' }}>
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
              <path d="M4 6H14M1 3L4 6L1 9M17 3L14 6L17 9" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Drag hint on initial load */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-10"
          style={{ opacity: isDragging ? 0 : 0.8, transition: 'opacity 0.3s' }}>
          <span className="text-white text-[10px] font-medium bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
            ← Drag to compare →
          </span>
        </div>
      </div>

      {title && (
        <div className="text-center">
          <h3 className="font-semibold text-foreground text-lg">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">Thumbnail Transformation</p>
        </div>
      )}
    </div>
  );
}
