import { CustomEase } from "gsap/CustomEase";
import { gsap } from "gsap";

export function registerEases() {
  if (typeof window !== "undefined") {
    gsap.registerPlugin(CustomEase);
    CustomEase.create("evIn", "M0,0,C0.192,0,0.33,-0.152,0.522,-0.078,0.641,-0.031,0.832,0.19,1,1");
    CustomEase.create("evOut", "M0,0,C0.128,0.572,0.257,1.016,0.512,1.09,0.672,1.136,0.838,1,1,1");
    CustomEase.create("evLift", "M0,0 C0.5,0 0.706,0.03 0.75,0.056 0.845,0.113 0.9,0.23 1,1");
  }
}
