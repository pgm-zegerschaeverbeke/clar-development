// import gsap from "gsap";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import loadLottieFiles from "./lottie";
import initMouse from "./animations/mouse";
import initTopToBottomAnimation from "./animations/top-to-bottom";
import initTextAnimations from "./animations/text";
import initCircleAnimations from "./animations/circles";
import initLoader from "./animations/loader";
import initTestimonialsScroll from "./animations/testimonials-scroll";
import initProfileHover from "./animations/profile-hover";

const DEV_MODE = false;

document.addEventListener("DOMContentLoaded", () => {
  if (DEV_MODE) {
    gsap.set(".loader", { display: "none" });
  } else {
    initLoader();
  }
  initTestimonialsScroll();
  initTopToBottomAnimation();
  initTextAnimations();
  initCircleAnimations();
  loadLottieFiles();
  initMouse();
  initProfileHover();
});

window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});
