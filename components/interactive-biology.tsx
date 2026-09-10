'use client';
import { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';
import TissueCultureIcon from './svg/tissue-culture-icon';
import MushroomIcon from './svg/mushroom-icon';
import OilBottleIcon from './svg/oil-bottle-icon';
import NanoGelDropletIcon from './svg/nano-gel-droplet-icon';

type CapType = 'plant' | 'mushroom' | 'oil' | 'nano' | null;

const CAPABILITIES = {
  plant: {
    id: 'plant',
    label: 'PLANT TISSUE CULTURE',
    description: 'Advanced in-vitro propagation for robust, disease-free plant genetics.',
    Icon: TissueCultureIcon
  },
  mushroom: {
    id: 'mushroom',
    label: 'MUSHROOM CULTIVATION',
    description: 'Specialized cultivation of premium fungal cultures.',
    Icon: MushroomIcon
  },
  oil: {
    id: 'oil',
    label: 'BOTANICAL OILS',
    description: 'Pure, potent botanical oils expertly extracted.',
    Icon: OilBottleIcon
  },
  nano: {
    id: 'nano',
    label: 'NANO GEL + EXTRACTS',
    description: 'Advanced nano-emulsions and precision compounding.',
    Icon: NanoGelDropletIcon
  }
};

export default function InteractiveBiology() {
  const [activeItem, setActiveItem] = useState<CapType>(null);
  const [hoveredItem, setHoveredItem] = useState<CapType>(null);
  const [droppedItem, setDroppedItem] = useState<CapType>(null);
  
  const targetRef = useRef<HTMLDivElement>(null);
  
  // Positional state for dragging
  const [positions, setPositions] = useState<Record<string, {x: number, y: number, dragging: boolean}>>({
    plant: { x: 0, y: 0, dragging: false },
    mushroom: { x: 0, y: 0, dragging: false },
    oil: { x: 0, y: 0, dragging: false },
    nano: { x: 0, y: 0, dragging: false }
  });

  const startPos = useRef({ x: 0, y: 0 });

  const handlePointerDown = (id: CapType, e: React.PointerEvent | React.TouchEvent) => {
    if(!id) return;
    
    // Prevent default touch behavior to stop scrolling while dragging
    if (e.type === 'touchstart' && e.cancelable) {
       // e.preventDefault(); // handled at document level if needed
    }

    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.PointerEvent).clientX;
      clientY = (e as React.PointerEvent).clientY;
    }

    setActiveItem(id);
    // If it was already dropped, reset it
    if(droppedItem === id) {
      setDroppedItem(null);
    }
    
    startPos.current = {
      x: clientX - positions[id].x,
      y: clientY - positions[id].y
    };
    
    setPositions(prev => ({
      ...prev,
      [id]: { ...prev[id], dragging: true }
    }));
  };

  const handlePointerMove = (e: React.PointerEvent | React.TouchEvent) => {
    if (!activeItem || !positions[activeItem].dragging) return;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.PointerEvent).clientX;
      clientY = (e as React.PointerEvent).clientY;
    }

    const newX = clientX - startPos.current.x;
    const newY = clientY - startPos.current.y;

    setPositions(prev => ({
      ...prev,
      [activeItem]: { ...prev[activeItem], x: newX, y: newY }
    }));

    checkIntersection(newX, newY, activeItem);
  };

  const handlePointerUp = () => {
    if (!activeItem) return;
    
    setPositions(prev => ({
      ...prev,
      [activeItem]: { ...prev[activeItem], dragging: false }
    }));

    if (hoveredItem === 'target') {
      snapToCenter(activeItem);
    } else {
      returnToOrigin(activeItem);
    }

    setActiveItem(null);
    setHoveredItem(null);
  };

  const checkIntersection = (x: number, y: number, id: string) => {
    if (!targetRef.current) return;
    
    // Simplified collision detection based on bounding rects
    // To properly calculate the item's rect mid-drag, we use the activeItem ref or just math
    const targetRect = targetRef.current.getBoundingClientRect();
    
    // We assume item is 120x120. We need to find its current center absolute position.
    // Instead of doing full DOM rects during render cycle, we can just grab the DOM node.
    const itemEl = document.getElementById(`drag-item-${id}`);
    if (!itemEl) return;
    
    const itemRect = itemEl.getBoundingClientRect();
    const itemCenterX = itemRect.left + itemRect.width / 2;
    const itemCenterY = itemRect.top + itemRect.height / 2;
    
    const targetCenterX = targetRect.left + targetRect.width / 2;
    const targetCenterY = targetRect.top + targetRect.height / 2;
    
    const dist = Math.hypot(targetCenterX - itemCenterX, targetCenterY - itemCenterY);
    
    // Radius of target is 150px, snap radius is maybe 120px
    if (dist < 120) {
      setHoveredItem('target');
    } else {
      setHoveredItem(null);
    }
  };

  const snapToCenter = (id: CapType) => {
    if(!id) return;
    setDroppedItem(id);
    
    // Force coordinates to 0,0 relative to a central wrapper, 
    // but since they are absolute positioned around the center, we need to calculate offset.
    // Simpler: when droppedItem === id, we apply a specific CSS class that moves it to center via transform,
    // overriding the inline style.
    setPositions(prev => ({
      ...prev,
      [id]: { x: 0, y: 0, dragging: false }
    }));
  };

  const returnToOrigin = (id: CapType) => {
    if(!id) return;
    if(droppedItem === id) setDroppedItem(null);
    setPositions(prev => ({
      ...prev,
      [id]: { x: 0, y: 0, dragging: false }
    }));
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: CapType) => {
    if(e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (droppedItem === id) {
        returnToOrigin(id);
      } else {
        // Return others
        if(droppedItem) returnToOrigin(droppedItem);
        snapToCenter(id);
      }
    }
  };

  useEffect(() => {
    // Add global event listeners for move/up to catch drags outside the elements
    const handleMove = (e: Event) => handlePointerMove(e as unknown as React.PointerEvent);
    const handleUp = () => handlePointerUp();
    
    window.addEventListener('mousemove', handleMove, {passive: false});
    window.addEventListener('touchmove', handleMove, {passive: false});
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchend', handleUp);
    
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
    };
  }, [activeItem, handlePointerMove, handlePointerUp]);

  return (
    <div className="relative w-full h-full min-h-[600px] flex items-center justify-center overflow-visible">
      {/* Orbit Rings */}
      <div className="absolute w-[300px] md:w-[450px] h-[300px] md:h-[450px] border border-invitro-sage/20 rounded-full"></div>
      <div className="absolute w-[450px] md:w-[650px] h-[450px] md:h-[650px] border border-invitro-sage/10 rounded-full"></div>
      
      {/* Central Target */}
      <div 
        ref={targetRef}
        className={`absolute w-64 h-64 md:w-80 md:h-80 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-500 z-10 bg-invitro-white/90 backdrop-blur-sm
          ${hoveredItem === 'target' ? 'border-invitro-green scale-105 bg-invitro-sage/10' : 'border-invitro-sage border-dashed'}
        `}
      >
        {!droppedItem ? (
          <div className="text-center animate-fade-in px-4">
             <svg viewBox="0 0 100 100" fill="none" stroke="#1A4331" strokeWidth="3" className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4">
                <path d="M50 10 C80 30 90 60 50 90 C10 60 20 30 50 10 Z" />
                <circle cx="50" cy="60" r="15" fill="#87A987" stroke="none" />
                <circle cx="50" cy="60" r="5" fill="#F7F5F0" stroke="none" />
            </svg>
            <h3 className="text-sm md:text-lg font-bold text-invitro-charcoal tracking-widest uppercase mb-2">INVITRO Bio-System</h3>
            <p className="text-xs md:text-sm text-invitro-sage">Cultivate. Extract. Refine.<br/>Drag or Select an item.</p>
          </div>
        ) : (
          <div className="text-center animate-fade-in px-6">
            <h3 className="text-lg md:text-xl font-bold text-invitro-green mb-3">{CAPABILITIES[droppedItem].label}</h3>
            <p className="text-sm text-invitro-charcoal">{CAPABILITIES[droppedItem].description}</p>
          </div>
        )}
      </div>

      {/* Draggable Items */}
      {Object.values(CAPABILITIES).map((cap, index) => {
        const isDragging = positions[cap.id].dragging;
        const isDropped = droppedItem === cap.id;
        
        // Base positioning logic
        let baseClasses = "absolute w-24 h-24 md:w-32 md:h-32 flex flex-col items-center justify-center cursor-grab focus-visible:ring-4 focus-visible:ring-invitro-amber outline-none rounded-full z-20 ";
        
        // Positional classes (4 corners around the orbit)
        if (cap.id === 'plant') baseClasses += "top-10 left-[10%] md:left-[20%] ";
        if (cap.id === 'mushroom') baseClasses += "top-10 right-[10%] md:right-[20%] ";
        if (cap.id === 'oil') baseClasses += "bottom-10 left-[10%] md:left-[20%] ";
        if (cap.id === 'nano') baseClasses += "bottom-10 right-[10%] md:right-[20%] ";
        
        // States
        if (isDragging) baseClasses += "cursor-grabbing scale-110 ";
        else if (!isDropped) baseClasses += "hover:scale-105 float-anim delay-" + (index * 1000) + " ";
        
        if (isDropped) {
          // Centered visually. We override the corner positioning by centering it.
          // Wait, centering it relative to its corner origin via CSS is hard, we handle it via inline style transform below.
        }

        // Calculate dynamic transform
        let transformStyle = '';
        if (isDropped) {
           // We need to translate it to the center. Since each starts at a corner, finding the exact transform is tricky.
           // Instead of raw CSS offsets for the corners, we can position them at 50% 50% and use transform to move them to corners!
           // This is MUCH cleaner for drag and drop. Let's adjust styles.
        }

        // Refactored Positioning: All items centered, then translated to corners.
        // corners:
        const cornerTransforms = {
           plant: 'translate(-120%, -120%)',
           mushroom: 'translate(120%, -120%)',
           oil: 'translate(-120%, 120%)',
           nano: 'translate(120%, 120%)'
        };
        
        // For mobile
        const cornerTransformsMobile = {
           plant: 'translate(-90%, -140%)',
           mushroom: 'translate(90%, -140%)',
           oil: 'translate(-90%, 140%)',
           nano: 'translate(90%, 140%)'
        };

        const transform = isDropped 
          ? `translate(0px, 0px) scale(0)` // scale 0 to hide it once dropped in center, or scale 1 to sit in center. Let's hide it so the text shows clearly.
          : isDragging 
            ? `translate(calc(${cornerTransforms[cap.id as keyof typeof cornerTransforms]} + ${positions[cap.id].x}px), calc(${positions[cap.id].y}px))` 
            : ``; // When idle, we apply cornerTransform via CSS classes for media queries

        // We'll use a wrapper for the corner positions to make math easy.
        
        return (
          <div 
            key={cap.id}
            id={`drag-item-${cap.id}`}
            className={`absolute top-1/2 left-1/2 w-24 h-24 md:w-32 md:h-32 -mt-12 -ml-12 md:-mt-16 md:-ml-16 z-20
              ${isDragging ? 'cursor-grabbing' : 'cursor-grab hover:scale-105 transition-transform duration-300'}
              ${!isDragging && !isDropped ? 'float-anim' : ''}
              ${isDropped ? 'opacity-0 scale-50 pointer-events-none' : 'opacity-100'}
            `}
            style={{
               transition: isDragging ? 'none' : 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
               transform: isDragging 
                  ? `translate(${positions[cap.id].x}px, ${positions[cap.id].y}px)` 
                  : 'translate(0,0)' // The corner layout is handled by a wrapper now
            }}
          >
            <div 
              className={`absolute inset-0 flex flex-col items-center justify-center outline-none focus-visible:ring-4 ring-invitro-amber rounded-full
                ${!isDragging && !isDropped ? `layout-${cap.id}` : ''}
              `}
              tabIndex={0}
              onPointerDown={(e) => handlePointerDown(cap.id as CapType, e)}
              onTouchStart={(e) => handlePointerDown(cap.id as CapType, e)}
              onKeyDown={(e) => handleKeyDown(e, cap.id as CapType)}
              role="button"
              aria-label={`Select ${cap.label}`}
            >
              <cap.Icon className="w-16 h-16 md:w-20 md:h-20 text-invitro-green drop-shadow-sm pointer-events-none" />
              <span className="text-[10px] md:text-xs font-bold text-invitro-charcoal text-center mt-2 pointer-events-none bg-invitro-white/50 px-2 py-1 rounded">
                {cap.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
