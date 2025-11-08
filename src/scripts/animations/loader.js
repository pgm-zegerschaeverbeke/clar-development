// loader.js - Updated version
import gsap from "gsap";
import initTitleAnimations from "./title";
import { mouseEnterAnimation, setLoaderActive } from "./mouse";

const $wrapper = document.querySelector("[data-animation='loader']");
const $logo = $wrapper?.querySelector("[data-animation-child='logo']");

function logoTimeline($el) {
  const tl = gsap.timeline();

  gsap.set($el, { y: "100%" });

  tl.to($el, {
    y: "0%",
    duration: 0.2,
    ease: "power2.out",
  })
    .to($el, {
      y: "0%",
      duration: 0.3,
    })
    .to($el, {
      y: "-100%",
      duration: 0.2,
      ease: "power2.in",
    });

  return tl;
}

function wrapperTimeline($el) {
  const tl = gsap.timeline();

  tl.to($el, {
    x: "100%",
    duration: 0.3,
    ease: "power3.in",
  }).set($el, {
    display: "none",
  });

  return tl;
}

function initLoader() {
  if (!$wrapper && !$logo) {
    return;
  }
  setLoaderActive(true);

  const masterTimeline = gsap.timeline({
    delay: 0.25,
    onComplete: () => {
      setTimeout(() => {
        initTitleAnimations();
        mouseEnterAnimation.restart();
      }, 100);
    },
  });

  masterTimeline
    .add(logoTimeline($logo))
    .add(wrapperTimeline($wrapper), ">+=0.2")
    .add(() => setLoaderActive(false));
}

export default initLoader;
