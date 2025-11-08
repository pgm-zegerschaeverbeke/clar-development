import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createStagger(
  selector,
  container,
  animationConfig,
  staggerConfig = {}
) {
  const $elements = gsap.utils.toArray(selector, container);

  if ($elements.length === 0) return null;

  return gsap.to($elements, {
    ...animationConfig,
    stagger: {
      amount: staggerConfig.amount || 0.3,
      from: staggerConfig.from || "start",
    },
  });
}

export function scrollTriggerConfig(trigger) {
  return {
      trigger: trigger,
      start: "top 80%",
      end: "bottom top",
      toggleActions: "play reset play reset",
  };
}
