import gsap from "gsap";
import { scrollTriggerConfig } from "./animationUtils";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function circleAnimation($svg) {
  const $circles = gsap.utils.toArray('[data-svg-origin="197.5 393.5"]', $svg);
  const circlesArray = Array.from($circles).reverse();
  const drawCircleConfig = {
    duration: 0.3,
    stagger: 0.1,
    ease: "linear",
  };

  gsap.fromTo(
    circlesArray,
    {
      scale: 0,
      transformOrigin: "bottom center",
      strokeWidth: 0,
    },
    {
      scale: 1,
      ...drawCircleConfig,
      scrollTrigger: scrollTriggerConfig($svg),
      strokeWidth: 1,
      stroke: "currentColor",
    }
  );
}

function initCircleAnimations() {
  const $svgElements = gsap.utils.toArray('svg[data-animation="circles"]');
  if ($svgElements.length === 0) return;

  $svgElements.forEach(($svg) => {
    circleAnimation($svg);
  });
}

export default initCircleAnimations;
