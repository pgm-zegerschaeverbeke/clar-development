// title.js - Updated version
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createStagger, scrollTriggerConfig } from "./animationUtils";

gsap.registerPlugin(ScrollTrigger);

export const swooshConfig = {
  y: "0%",
  rotate: 0,
  duration: 0.4,
  ease: "power1.out",
};

function titleAnimation(container) {
  const $titleText = gsap.utils.toArray(
    "[data-animation-child='title']",
    container
  );

  if ($titleText.length === 0) return;



  gsap.set($titleText, {
    y: "120%",
    rotate: 5,
  });

  const titleTimeline = gsap.timeline({
    scrollTrigger: scrollTriggerConfig(container),
  });

  if ($titleText.length === 4) {
    const $firstPair = $titleText.slice(0, 2);
    const $secondPair = $titleText.slice(2, 4);

    titleTimeline
      .to($firstPair, {
        ...swooshConfig,
        stagger: 0.1,
      })
      .to(
        $secondPair,
        {
          ...swooshConfig,
          stagger: 0.1,
        },
        "+=0.2"
      );
  } else {
    titleTimeline.add(
      createStagger("[data-animation-child='title']", container, swooshConfig, {
        amount: 0.5,
        from: "start",
      })
    );
  }
}

function initTitleAnimations() {
  const $containers = gsap.utils.toArray("[data-animation='title']");

  if ($containers.length === 0) return;

  $containers.forEach((container) => {
    titleAnimation(container);
  });
}

export default initTitleAnimations;
