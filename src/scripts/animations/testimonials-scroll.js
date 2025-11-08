import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function quotesScroll($container) {
  const $quotes = $container.querySelectorAll("[data-animation-trigger='quote']");
  const $heroSection = document.querySelector("[data-color-target='hero-section']");

  const scrollWidth = $container.scrollWidth;
  const scrollDistance = scrollWidth + 128;
  
  const containerMovement = gsap.to($container, {
    x: -scrollDistance,
    ease: "none",
    scrollTrigger: {
      trigger: $container,
      start: "top top",
      end: `+=${scrollDistance}`,
      scrub: true,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    }
  });
  
  const initialBgColor = $heroSection?.dataset.bgColor;
  const initialTextColor = $heroSection?.dataset.textColor;
  
  $quotes.forEach(($quote, index) => {
    const bgColor = $quote.dataset.bgColor;
    const textColor = $quote.dataset.textColor;
    
    if (bgColor && textColor) {
      ScrollTrigger.create({
        trigger: $quote,
        start: "left 25%",
        containerAnimation: containerMovement,
        onEnter: () => {
          gsap.to($heroSection, {
            backgroundColor: bgColor,
            color: textColor,
            duration: 0.3,
            ease: "power2.out"
          });
        },
        onEnterBack: () => {
          gsap.to($heroSection, {
            backgroundColor: bgColor,
            color: textColor,
            duration: 0.3,
            ease: "power2.out"
          });
        },
        onLeaveBack: () => {
          if (index === 0) {
            gsap.to($heroSection, {
              backgroundColor: initialBgColor,
              color: initialTextColor,
              duration: 0.3,
              ease: "power2.out"
            });
          }
        }
      });
    }
  });
  
  ScrollTrigger.create({
    trigger: $container,
    start: "left 25%",
    containerAnimation: containerMovement,
    onLeaveBack: () => {
      gsap.to($heroSection, {
        backgroundColor: initialBgColor,
        color: initialTextColor,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  });
  
  ScrollTrigger.create({
    trigger: $container,
    start: "top top",
    end: `+=${scrollDistance}`,
    scrub: true,
    onUpdate: () => {
      const $displayElement = document.querySelector('[data-animation-child="top-to-bottom-element"]');
      if (!$displayElement) return;

      const displayBoundary = $displayElement.getBoundingClientRect().right + 32;
      const fadeDistance = 400;
      
      $quotes.forEach((quote) => {
        const quoteLeft = quote.getBoundingClientRect().left;

        if (quoteLeft <= displayBoundary) {
          const distance = quoteLeft - displayBoundary;
          let fadeAmount = 0;
          
          if (distance <= -fadeDistance) {
            fadeAmount = 1;
          } else if (distance <= 0) {
            fadeAmount = Math.abs(distance) / fadeDistance;
          }
          
          if (fadeAmount > 0) {
            const fadePercent = fadeAmount * 100;
            const maskValue = `linear-gradient(to right, transparent 0%, transparent ${fadePercent}%, black ${fadePercent + 5}%, black 100%)`;
            quote.style.mask = maskValue;
            quote.style.webkitMask = maskValue;
          } else {
            quote.style.mask = "none";
            quote.style.webkitMask = "none";
          }
        } else {
          quote.style.mask = "none";
          quote.style.webkitMask = "none";
        }
      });
    }
  });
}

function initHorizontalScroll() {
  const quotesContainers = document.querySelectorAll("[data-animation='horizontal-scroll']");
  
  quotesContainers.forEach(container => {
    quotesScroll(container);
  });
}

window.addEventListener("resize", () => {
  ScrollTrigger.refresh();
});

export default initHorizontalScroll;