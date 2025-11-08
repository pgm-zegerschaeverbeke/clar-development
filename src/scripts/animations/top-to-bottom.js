import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function topToBottomAnimation($container) {
  const $topToBottomElement = $container.querySelector(
    "[data-animation-child='top-to-bottom-element']"
  );

  const endPositionY = () => {
    const containerHeight = $container.offsetHeight;
    const elementHeight = $topToBottomElement.offsetHeight;
    return containerHeight - elementHeight - 16;
  };
  

  gsap.fromTo(
    $topToBottomElement,
    {
      y: 0,
    },
    {
      y: endPositionY(),
      ease: "none",
      scrollTrigger: {
        trigger: $container,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
      },
    }
  );
}

function lottieParallaxAnimation($container) {
  const $lottieElement = $container.querySelector(
    "[data-animation-child='lottie-parallax']"
  );

  const endPositionY = () => {
    const containerHeight = $container.offsetHeight;
    const elementHeight = $lottieElement.offsetHeight;
    return containerHeight - elementHeight;
  };

  gsap.fromTo(
    $lottieElement,
    {
      y: 0,
    },
    {
      y: endPositionY(),
      ease: "none",
      scrollTrigger: {
        trigger: $container,
        start: "top top",
        end: "bottom bottom",
        scrub: 3,
        invalidateOnRefresh: true,
      },
    }
  );
}

function initTopToBottomAnimation() {
  const $containers = document.querySelectorAll(
    "[data-animation='top-to-bottom']"
  );
  const $lottieParallaxContainers = document.querySelectorAll(
    "[data-animation='lottie-parallax']"
  );

  if ($containers.length === 0 && $lottieParallaxContainers.length === 0)
    return;

  $containers.forEach(($container) => {
    topToBottomAnimation($container);
  });

  $lottieParallaxContainers.forEach(($container) => {
    lottieParallaxAnimation($container);
  });
}

export default initTopToBottomAnimation;
