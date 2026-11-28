"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { CustomEase } from "gsap/CustomEase";
import Stage from "./stage";
import { useHeroDrag } from "./use-hero-drag";
import "./hero.css";

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeSubject, setActiveSubject] = useState("tissue");

  useHeroDrag(rootRef, activeSubject, setActiveSubject);

  useEffect(() => {
    gsap.registerPlugin(Draggable, MorphSVGPlugin, CustomEase);
    
    // Exact eases from the spec
    const EASE_IN = CustomEase.create("evIn", "M0,0,C0.192,0,0.33,-0.152,0.522,-0.078,0.641,-0.031,0.832,0.19,1,1");
    const EASE_OUT = CustomEase.create("evOut", "M0,0,C0.128,0.572,0.257,1.016,0.512,1.09,0.672,1.136,0.838,1,1,1");
    const EASE_LIFT = CustomEase.create("evLift", "M0,0 C0.5,0 0.706,0.03 0.75,0.056 0.845,0.113 0.9,0.23 1,1");
    
    const ctx = gsap.context(() => {
      document.body.style.overflow = "hidden";
      
      // Morph circle intro
      gsap.to("#tissue-path", { duration: 0.5, ease: EASE_IN, morphSVG: "#circle" });

      const drawArc = (el: string) => gsap.to(el, {
        duration: 0.4, ease: "none", strokeDasharray: "364px 364px"
      });

      const reveal = (slug: string) => {
        document.querySelector(`.block-drag.${slug}`)?.classList.add("start");
        document.querySelector(`.magnet-btn-${slug} > svg`)?.classList.add("start");
      };

      const order = ["nanogel", "oil", "mushroom", "tissue"];

      gsap.delayedCall(0.5, () => {
        reveal(order[0]);
        drawArc(".arc-tr").eventCallback("onComplete", () => {
          reveal(order[1]);
          drawArc(".arc-tl").eventCallback("onComplete", () => {
            reveal(order[2]);
            drawArc(".arc-bl").eventCallback("onComplete", () => {
              reveal(order[3]);
              document.querySelector(".big")?.classList.add("start");
              document.querySelector(".circle-bg")?.classList.add("start");
              const dots = document.querySelector(".dots");
              dots?.classList.add("start");

              dots?.addEventListener("transitionend", () => {
                const block = document.querySelector(".block-drag.tissue");
                block?.classList.add("hover-start");
                gsap.delayedCall(0.7, () => {
                  gsap.to(block, {
                    duration: 0.8, ease: EASE_LIFT, y: "-320px",
                    onComplete() {
                      block?.classList.remove("hover-start");
                      // Morphs #tissue-path back to its original shape (or mushroom if active)
                      // GSAP 3 MorphSVG allows passing the original path string if we saved it,
                      // or we can just morph it to itself if we use a hidden template.
                      // Actually, if we just morph it to the raw path string of tissue-path...
                      // Wait, let's just trigger the 'home-active' event or manually morph it.
                      // Let's morph #tissue-path back to its original path attribute.
                      // Since we are changing activeSubject via React state, we can just let useHeroDrag handle it, or morph it here.
                      gsap.to("#tissue-path", {
                        duration: 0.6, ease: EASE_OUT, morphSVG: "M327,150 C370,150 400,200 400,280 C400,360 370,410 327,410 C284,410 254,360 254,280 C254,200 284,150 327,150 Z",
                        onComplete: () => {
                          document.body.style.overflow = "auto";
                          document.querySelector(".home")?.classList.add("started");
                          block?.classList.add("active");
                          block?.parentElement?.classList.add("active");
                          // Properly activate the text and signs via classes instead of inline opacity
                          document.querySelector(".tissue-text")?.classList.add("active");
                          document.querySelector(".sign-tissue")?.classList.add("active");
                          gsap.to(".down", { opacity: 1, duration: 0.3 });
                        }
                      });
                    }
                  });
                });
              }, { once: true });
            });
          });
        });
      });
    }, rootRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section className="home" ref={rootRef}>
      <div className="half-bg" />
      <div className="briks-top"></div>
      <div className="briks-bot"></div>
      <div className="wrapper"><div className="briks-bot"></div></div>
      <Stage activeSubject={activeSubject} setActiveSubject={setActiveSubject} />
      <div className="down link anchor-but" data-id="down">
        <span>scroll down</span>
      </div>
    </section>
  );
}
