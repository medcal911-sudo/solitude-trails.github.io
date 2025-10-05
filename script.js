/**
 * Reusable image rotation script
 * Each <img> should have data-rotate="key" and an array of sources defined below.
 */
const rotations = {
  profile1: ["profile.jpg", "profile2.jpg"],
  profile2: ["profile2.jpg", "profile.jpg"]
};

function startRotation(img, sources, interval = 6000) {
  let index = 0;
  setInterval(() => {
    img.classList.add("fade-out");
    setTimeout(() => {
      index = (index + 1) % sources.length;
      img.src = sources[index];
      img.classList.remove("fade-out");
    }, 1000);
  }, interval);
}

// Initialize all rotating images
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("img[data-rotate]").forEach(img => {
    const key = img.getAttribute("data-rotate");
    if (rotations[key]) {
      startRotation(img, rotations[key]);
    }
  });
});
