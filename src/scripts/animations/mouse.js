import gsap from "gsap";

const $mouseContainer = document.querySelector("[data-animation='mouse']");
const $mouseBall = $mouseContainer?.querySelector(
  "[data-animation-child='mouse-ball']"
);

let isLoaderActive = true;

const fadeConfig = {
  duration: 0.5,
  ease: "power2.inOut",
};
const followConfig = {
  duration: 0.5,
  ease: "power2.out",
};

export function setLoaderActive(active) {
  isLoaderActive = active;
}

export const mouseEnterAnimation = gsap.to($mouseBall, {
  scale: 1,
  ...fadeConfig,
  paused: true,
});

const mouseLeaveAnimation = gsap.to($mouseBall, {
  scale: 0,
  ...fadeConfig,
  paused: true,
});

function initMouse() {
  const mm = gsap.matchMedia();
  mm.add("(pointer:fine)", () => {
    const quickToX = gsap.quickTo($mouseContainer, "x", {
      ...followConfig,
    });
    const quickToY = gsap.quickTo($mouseContainer, "y", {
      ...followConfig,
    });

    document.addEventListener("mousemove", (event) => {
      const { clientX, clientY } = event;
      quickToX(clientX);
      quickToY(clientY);
    });
    document.addEventListener("mouseleave", () => {
      if (!isLoaderActive) {
        mouseLeaveAnimation.restart();
      }
    });
    document.addEventListener("mouseenter", () => {
      if (!isLoaderActive) {
        mouseEnterAnimation.restart();
      }
    });
  });
}

export default initMouse;
