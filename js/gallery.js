const carousel = document.querySelector("#memory-carousel");

if (carousel) {
  const slides = [...carousel.querySelectorAll(".memory-frame")];
  const count = document.querySelector("#gallery-count");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interval = 10000;
  let currentIndex = 0;
  const isPlaying = !reduceMotion;
  let isVisible = false;
  let timer;
  let pointerStart;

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
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === currentIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
    });
    count.textContent = `${currentIndex + 1} / ${slides.length}`;
    scheduleNext();
  }

  carousel.querySelector(".gallery-slides").addEventListener("pointerdown", (event) => {
    if (event.isPrimary) {
      pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }
  });

  carousel.querySelector(".gallery-slides").addEventListener("pointerup", (event) => {
    if (!pointerStart || event.pointerId !== pointerStart.id) {
      return;
    }

    const deltaX = event.clientX - pointerStart.x;
    const deltaY = event.clientY - pointerStart.y;
    pointerStart = undefined;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
      showSlide(currentIndex + (deltaX < 0 ? 1 : -1));
    }
  });

  carousel.querySelector(".gallery-slides").addEventListener("pointercancel", () => {
    pointerStart = undefined;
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
