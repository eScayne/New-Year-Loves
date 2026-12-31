const carousel = document.querySelector("#memory-carousel");

if (carousel) {
  const slides = [...carousel.querySelectorAll(".memory-frame")];
  const previousButton = document.querySelector("#gallery-previous");
  const nextButton = document.querySelector("#gallery-next");
  const playButton = document.querySelector("#gallery-play");
  const count = document.querySelector("#gallery-count");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interval = 10000;
  let currentIndex = 0;
  let isPlaying = !reduceMotion;
  let isVisible = false;
  let timer;
  let pointerStart;

  slides.forEach((slide) => {
    const image = slide.querySelector("img");
    if (image) {
      image.addEventListener("load", () => slide.classList.add("has-photo"));
      if (image.complete && image.naturalWidth) {
        slide.classList.add("has-photo");
      }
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
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== currentIndex;
    });
    count.textContent = `${currentIndex + 1} / ${slides.length}`;
    scheduleNext();
  }

  function setPlaying(playing) {
    isPlaying = playing;
    playButton.textContent = isPlaying ? "Pause slideshow" : "Play slideshow";
    playButton.setAttribute("aria-label", playButton.textContent);
    scheduleNext();
  }

  previousButton.addEventListener("click", () => showSlide(currentIndex - 1));
  nextButton.addEventListener("click", () => showSlide(currentIndex + 1));
  playButton.addEventListener("click", () => setPlaying(!isPlaying));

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

  setPlaying(isPlaying);
}
