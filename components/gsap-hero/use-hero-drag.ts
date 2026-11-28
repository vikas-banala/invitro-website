import { useEffect, useRef, RefObject } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable, MorphSVGPlugin, CustomEase);
}

export function useHeroDrag(
  rootRef: RefObject<HTMLDivElement | null>,
  activeSubject: string,
  setActiveSubject: (subject: string) => void
) {
  const activeSubjectRef = useRef(activeSubject);

  useEffect(() => {
    activeSubjectRef.current = activeSubject;
  }, [activeSubject]);

  useEffect(() => {
    if (!rootRef.current) return;
    const stage = rootRef.current.querySelector(".drag-container") as HTMLElement;
    if (!stage) return;

    let currentSlug = activeSubjectRef.current;
    
    // Register eases
    const EASE_IN = CustomEase.create("evIn", "M0,0,C0.192,0,0.33,-0.152,0.522,-0.078,0.641,-0.031,0.832,0.19,1,1");
    const EASE_OUT = CustomEase.create("evOut", "M0,0,C0.128,0.572,0.257,1.016,0.512,1.09,0.672,1.136,0.838,1,1,1");

    function hideAllRipples() {
      rootRef.current?.querySelectorAll(".circle-anim-1, .circle-anim-2, .circle-anim-3")
        .forEach(el => el.classList.add("hidden"));
    }

    const draggables = Draggable.create(".block-drag", {
      bounds: ".drag-container",
      onPress() {
        this.target.classList.add("hover");
        rootRef.current?.querySelector(".circle-anim-1")?.classList.remove("hidden");
        
        rootRef.current?.querySelectorAll<HTMLElement>(".drag-text span").forEach((el) => {
          el.style.transform = "translateY(-50%)";
        });
      },
      onDrag(e) {
        const r = stage.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        let clientX = e.clientX;
        let clientY = e.clientY;
        
        // Touch fallback
        if (e.touches && e.touches.length > 0) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
        }

        const d = Math.hypot(clientX - cx, clientY - cy);
        const tier = d < 130 ? 3 : d < 190 ? 2 : 1;
        
        hideAllRipples();
        rootRef.current?.querySelector(`.circle-anim-${tier}`)?.classList.remove("hidden");

        if (this.hitTest(".circle-bg")) {
          stage.style.pointerEvents = "none";
          this.target.classList.remove("hover");

          const id = this.target.getAttribute("data-id") || "";
          
          const flings: Record<string, {x: number, y: number}> = {
            "mushroom-min": { x: 320, y: 0 },
            "tissue-min": { x: 0, y: -320 },
            "oil-min": { x: 0, y: 320 },
            "nanogel-min": { x: -320, y: 0 }
          };
          
          gsap.to(this.target, { duration: 0.7, opacity: 0, ...flings[id] });
          this.endDrag();

          const next = id.replace("-min", "");
          const prev = currentSlug;
          currentSlug = next;
          setActiveSubject(next);

          rootRef.current?.querySelectorAll(".block-drag").forEach(b => {
            b.classList.remove("active");
            b.parentElement?.classList.remove("active");
          });

          // Swap subject morph
          gsap.timeline()
            .to("#tissue-path", { duration: 0.5, ease: EASE_IN, morphSVG: "#circle" })
            .to("#tissue-path", { duration: 0.3, ease: EASE_OUT, morphSVG: `#${next}-path` });
            
          // Hide previous bones and show next bones
          rootRef.current?.querySelector(`.${prev}-bones`)?.classList.remove("on");
          rootRef.current?.querySelector(`.${next}-bones`)?.classList.add("on");

          setTimeout(() => {
            hideAllRipples();
            this.target.classList.add("active");
            this.target.parentElement?.classList.add("active");
            stage.style.pointerEvents = "auto";
          }, 1000);
        }
      },
      onRelease() {
        hideAllRipples();
        this.target.classList.remove("hover");
        rootRef.current?.querySelectorAll<HTMLElement>(".drag-text span").forEach((el) => {
          el.style.transform = "translateY(0)";
        });
      },
      onDragEnd() {
        const didHit = this.hitTest(".circle-bg");
        if (!didHit) {
          gsap.to(this.target, { 
            duration: 0.7, x: 0, y: 0, 
            onComplete: () => { this.target.style.opacity = "1"; } 
          });
        } else {
          const el = this.target;
          setTimeout(() => {
            gsap.to(el, { 
              duration: 0.7, x: 0, y: 0, 
              onComplete: () => { el.style.opacity = "1"; } 
            });
            stage.style.pointerEvents = "auto";
          }, 1000);
        }
      }
    });

    return () => {
      draggables.forEach(d => d.kill());
    };
  }, [rootRef, setActiveSubject]);
}
