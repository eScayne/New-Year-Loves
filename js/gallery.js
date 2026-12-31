const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-parallax]").forEach((frame) => {
  const image = frame.querySelector("img");
  if (image) {
    image.addEventListener("load", () => frame.classList.add("has-photo"));
    if (image.complete && image.naturalWidth) {
      frame.classList.add("has-photo");
    }
  }

  if (!reduceMotion) {
    frame.addEventListener("pointermove", (event) => {
      const bounds = frame.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      frame.style.setProperty("--tilt-x", `${x * 5}deg`);
      frame.style.setProperty("--tilt-y", `${y * -5}deg`);
      frame.style.setProperty("--image-x", `${x * -10}px`);
      frame.style.setProperty("--image-y", `${y * -10}px`);
    });

    frame.addEventListener("pointerleave", () => {
      frame.style.setProperty("--tilt-x", "0deg");
      frame.style.setProperty("--tilt-y", "0deg");
      frame.style.setProperty("--image-x", "0px");
      frame.style.setProperty("--image-y", "0px");
    });
  }
});

