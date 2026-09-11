'use client';
import { useState, useRef, PointerEvent } from 'react';
import TissueCultureIcon from './svg/tissue-culture-icon';
import MushroomIcon from './svg/mushroom-icon';
import OilBottleIcon from './svg/oil-bottle-icon';
import NanoGelDropletIcon from './svg/nano-gel-droplet-icon';

import TissueCultureXray from './svg/tissue-culture-xray';
import MushroomXray from './svg/mushroom-xray';
import OilBottleXray from './svg/oil-bottle-xray';
import NanoGelXray from './svg/nano-gel-xray';

type CapType = 'plant' | 'mushroom' | 'oil' | 'nano' | null;

const CAPABILITIES = {
  plant: {
    id: 'plant',
    label: 'PLANT TISSUE CULTURE',
    description: 'Advanced in-vitro propagation for robust, disease-free plant genetics.',
    Icon: TissueCultureIcon,
    Xray: TissueCultureXray,
    positionClass: 'top-[calc(50%-180px)] left-[calc(50%-150px)] md:top-[calc(50%-260px)] md:left-[calc(50%-260px)]'
  },
  mushroom: {
    id: 'mushroom',
    label: 'MUSHROOM CULTIVATION',
    description: 'Specialized cultivation of premium fungal cultures.',
    Icon: MushroomIcon,
    Xray: MushroomXray,
    positionClass: 'top-[calc(50%-180px)] right-[calc(50%-150px)] md:top-[calc(50%-260px)] md:right-[calc(50%-260px)]'
  },
  oil: {
    id: 'oil',
    label: 'BOTANICAL OILS',
    description: 'Pure, potent botanical oils expertly extracted.',
    Icon: OilBottleIcon,
    Xray: OilBottleXray,
    positionClass: 'bottom-[calc(50%-180px)] left-[calc(50%-150px)] md:bottom-[calc(50%-260px)] md:left-[calc(50%-260px)]'
  },
  nano: {
    id: 'nano',
    label: 'NANO GEL + EXTRACTS',
    description: 'Advanced nano-emulsions and precision compounding.',
    Icon: NanoGelDropletIcon,
    Xray: NanoGelXray,
    positionClass: 'bottom-[calc(50%-180px)] right-[calc(50%-150px)] md:bottom-[calc(50%-260px)] md:right-[calc(50%-260px)]'
  }
};

export default function InteractiveBiology() {
  const [activeItem, setActiveItem] = useState<CapType>(null);
  const [hoveredItem, setHoveredItem] = useState<CapType | 'target'>(null);
  const [droppedItem, setDroppedItem] = useState<CapType>(null);
  
  const targetRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  
  const [positions, setPositions] = useState<Record<string, {x: number, y: number, dragging: boolean}>>({
    plant: { x: 0, y: 0, dragging: false },
    mushroom: { x: 0, y: 0, dragging: false },
    oil: { x: 0, y: 0, dragging: false },
    nano: { x: 0, y: 0, dragging: false }
  });

  const startPos = useRef({ x: 0, y: 0 });

  const handlePointerDown = (id: CapType, e: PointerEvent<HTMLDivElement>) => {
    if(!id) return;
    
    // Explicit pointer capture
    e.currentTarget.setPointerCapture(e.pointerId);

    setActiveItem(id);
    if(droppedItem === id) {
      setDroppedItem(null);
    }
    
    startPos.current = {
      x: e.clientX - positions[id].x,
      y: e.clientY - positions[id].y
    };
    
    setPositions(prev => ({
      ...prev,
      [id]: { ...prev[id], dragging: true }
    }));
  };

  const handlePointerMove = (id: CapType, e: PointerEvent<HTMLDivElement>) => {
    if (!id || activeItem !== id || !positions[id].dragging) return;
    
    const newX = e.clientX - startPos.current.x;
    const newY = e.clientY - startPos.current.y;

    setPositions(prev => ({
      ...prev,
      [id]: { ...prev[id], x: newX, y: newY }
    }));

    checkIntersection(id);
  };

  const handlePointerUp = (id: CapType, e: PointerEvent<HTMLDivElement>) => {
    if (!id || activeItem !== id) return;
    
    e.currentTarget.releasePointerCapture(e.pointerId);

    setPositions(prev => ({
      ...prev,
      [id]: { ...prev[id], dragging: false }
    }));

    if (hoveredItem === 'target') {
      snapToCenter(id);
    } else {
      returnToOrigin(id);
    }

    setActiveItem(null);
    setHoveredItem(null);
  };

  const checkIntersection = (id: string) => {
    if (!targetRef.current) return;
    
    const targetRect = targetRef.current.getBoundingClientRect();
    const itemEl = itemRefs.current[id];
    if (!itemEl) return;
    
    const itemRect = itemEl.getBoundingClientRect();
    const itemCenterX = itemRect.left + itemRect.width / 2;
    const itemCenterY = itemRect.top + itemRect.height / 2;
    
    const targetCenterX = targetRect.left + targetRect.width / 2;
    const targetCenterY = targetRect.top + targetRect.height / 2;
    
    const dist = Math.hypot(targetCenterX - itemCenterX, targetCenterY - itemCenterY);
    
    if (dist < 120) {
      setHoveredItem('target');
    } else {
      setHoveredItem(null);
    }
  };

  const snapToCenter = (id: CapType) => {
    if(!id) return;
    
    // Reset any previously dropped item back to origin
    if (droppedItem && droppedItem !== id) {
       returnToOrigin(droppedItem);
    }
    
    const targetEl = targetRef.current;
    const itemEl = itemRefs.current[id];
    
    if (targetEl && itemEl) {
       const tRect = targetEl.getBoundingClientRect();
       const iRect = itemEl.getBoundingClientRect();
       
       const iCenterX = iRect.left + iRect.width / 2;
       const iCenterY = iRect.top + iRect.height / 2;
       
       const tCenterX = tRect.left + tRect.width / 2;
       const tCenterY = tRect.top + tRect.height / 2;
       
       const dx = tCenterX - iCenterX;
       const dy = tCenterY - iCenterY;
       
       setPositions(prev => ({
         ...prev,
         [id]: { x: prev[id].x + dx, y: prev[id].y + dy, dragging: false }
       }));
    }
    
    setDroppedItem(id);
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
        snapToCenter(id);
      }
    }
  };

  // The active dropped item component
  const ActiveXray = droppedItem ? CAPABILITIES[droppedItem].Xray : null;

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
          <div className="text-center animate-fade-in px-6 w-full flex flex-col items-center justify-center h-full relative">
            {ActiveXray && <ActiveXray className="absolute opacity-10 w-48 h-48 md:w-64 md:h-64 pointer-events-none" />}
            <h3 className="text-lg md:text-xl font-bold text-invitro-green mb-3 z-10">{CAPABILITIES[droppedItem].label}</h3>
            <p className="text-sm text-invitro-charcoal z-10">{CAPABILITIES[droppedItem].description}</p>
          </div>
        )}
      </div>

      {/* Draggable Items */}
      {Object.values(CAPABILITIES).map((cap) => {
        const isDragging = positions[cap.id].dragging;
        const isDropped = droppedItem === cap.id;
        
        return (
          <div 
            key={cap.id}
            className={`absolute w-24 h-24 md:w-32 md:h-32 z-20 ${cap.positionClass}
              ${!isDragging && !isDropped ? 'float-anim' : ''}
              ${isDropped ? 'opacity-0 scale-50 pointer-events-none' : 'opacity-100'}
            `}
            style={{
               transition: isDragging ? 'none' : 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
               transform: `translate(${positions[cap.id].x}px, ${positions[cap.id].y}px) scale(${isDragging ? 1.1 : 1})`,
               zIndex: isDragging ? 30 : 20
            }}
          >
            <div 
              ref={el => { itemRefs.current[cap.id] = el }}
              className={`absolute inset-0 flex flex-col items-center justify-center outline-none focus-visible:ring-4 ring-invitro-amber rounded-full bg-invitro-white/50 backdrop-blur-sm touch-none cursor-grab active:cursor-grabbing`}
              tabIndex={0}
              onPointerDown={(e) => handlePointerDown(cap.id as CapType, e)}
              onPointerMove={(e) => handlePointerMove(cap.id as CapType, e)}
              onPointerUp={(e) => handlePointerUp(cap.id as CapType, e)}
              onPointerCancel={(e) => handlePointerUp(cap.id as CapType, e)}
              onKeyDown={(e) => handleKeyDown(e, cap.id as CapType)}
              role="button"
              aria-label={`Select ${cap.label}`}
            >
              <cap.Icon className="w-16 h-16 md:w-20 md:h-20 text-invitro-green drop-shadow-sm pointer-events-none" />
              <span className="text-[10px] md:text-xs font-bold text-invitro-charcoal text-center mt-2 pointer-events-none bg-invitro-white/80 px-2 py-1 rounded shadow-sm">
                {cap.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
