import gsap from "gsap";

const $hoverImage = document.createElement("img");
$hoverImage.className = "profile-hover-image";
document.body.appendChild($hoverImage);

const followConfig = {
  duration: 0.3,
  ease: "power2.out",
};

const showConfig = {
  duration: 0.3,
  ease: "power2.out",
};

const quickToX = gsap.quickTo($hoverImage, "left", {
  ...followConfig,
});
const quickToY = gsap.quickTo($hoverImage, "top", {
  ...followConfig,
});

const showImage = gsap.to($hoverImage, {
  opacity: 1,
  scale: 1,
  ...showConfig,
  paused: true,
});

function profileHover($profile) {
  const imagePath = $profile.dataset.profileImage;
  if (!imagePath) return;

  const $title = $profile.querySelector("[data-animation-child='profile-title']");
  if (!$title) return;

  $title.addEventListener("mouseenter", (e) => {
    $hoverImage.src = imagePath;
    quickToX(e.clientX);
    quickToY(e.clientY);
    showImage.restart();
  });

  $title.addEventListener("mousemove", (e) => {
    quickToX(e.clientX);
    quickToY(e.clientY);
  });

  $title.addEventListener("mouseleave", () => {
    showImage.reverse();
  });
}

function initProfileHover() {
  const $profiles = document.querySelectorAll("[data-animation='profile-hover']");
  if ($profiles.length === 0) return;

  $profiles.forEach(($profile) => {
    profileHover($profile);
  });
}

export default initProfileHover;

