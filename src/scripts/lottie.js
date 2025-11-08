import { DotLottie } from "@lottiefiles/dotlottie-web";

function loadLottieFiles() {
  const $canvasses = document.querySelectorAll("canvas[data-lottie-source]");

  $canvasses.forEach(($canvas) => {
    const lottieSource = $canvas.getAttribute("data-lottie-source");
    const src = `./assets/lotties/${lottieSource}`;
    new DotLottie({
      autoplay: true,
      loop: true,
      canvas: $canvas,
      speed: 2,
      layout: {
        fit: "cover",
        align: [5, 0],
      },
      src: src,
    });
  });
}

export default loadLottieFiles;
