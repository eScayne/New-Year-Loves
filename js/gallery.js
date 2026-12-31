const carousel = document.querySelector("#memory-carousel");

if (carousel) {
  const track = carousel.querySelector(".gallery-slides");
  const slides = [...track.querySelectorAll(".memory-frame")];
  const count = document.querySelector("#gallery-count");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interval = 10000;
  let currentIndex = 0;
  const isPlaying = !reduceMotion;
  let isVisible = false;
  let timer;
  let isAtForwardClone = false;
  let isAtBackwardClone = false;

  slides.forEach((slide) => {
    const photoWindow = slide.querySelector(".photo-window");
    ["previous", "next"].forEach((direction) => {
      const hotspot = document.createElement("button");
      hotspot.type = "button";
      hotspot.className = `photo-hotspot photo-hotspot--${direction}`;
      hotspot.dataset.step = direction === "next" ? "1" : "-1";
      hotspot.setAttribute("aria-label", `${direction === "next" ? "Next" : "Previous"} photo`);
      photoWindow.append(hotspot);
    });
  });

  [slides.at(-1), slides[0]].forEach((slide, index) => {
    const clone = slide.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.inert = true;
    if (index === 0) {
      track.prepend(clone);
    } else {
      track.append(clone);
    }
  });

  function clearTimer() {
    window.clearTimeout(timer);
    timer = undefined;
  }

  function scheduleNext() {
    clearTimer();
    if (isPlaying && isVisible && !document.hidden) {
      timer = window.setTimeout(() => showSlide(currentIndex + 1), interval);
    }
  }

  function showSlide(index) {
    const wrapsForward = currentIndex === slides.length - 1 && index === slides.length;
    const wrapsBackward = currentIndex === 0 && index === -1;
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === currentIndex;
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
    });
    isAtForwardClone = wrapsForward;
    isAtBackwardClone = wrapsBackward;
    const trackIndex = wrapsForward ? slides.length + 1 : wrapsBackward ? 0 : currentIndex + 1;
    const offset = trackIndex === 0 ? 0 : -trackIndex * 100;
    track.style.transform = `translate3d(${offset}%, 0, 0)`;
    count.textContent = `${currentIndex + 1} / ${slides.length}`;
    scheduleNext();
  }

  track.addEventListener("click", (event) => {
    const hotspot = event.target.closest(".photo-hotspot");
    if (hotspot) {
      showSlide(currentIndex + Number(hotspot.dataset.step));
    }
  });

  track.addEventListener("transitionend", (event) => {
    if (event.target !== track || event.propertyName !== "transform" || (!isAtForwardClone && !isAtBackwardClone)) {
      return;
    }

    isAtForwardClone = false;
    isAtBackwardClone = false;
    track.style.transition = "none";
    track.style.transform = `translate3d(-${(currentIndex + 1) * 100}%, 0, 0)`;
    track.getBoundingClientRect();
    track.style.removeProperty("transition");
  });

  document.addEventListener("visibilitychange", scheduleNext);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      scheduleNext();
    });
    observer.observe(carousel);
  } else {
    isVisible = true;
    scheduleNext();
  }

  showSlide(currentIndex);
}
