const envelopeButton = document.querySelector("#wish-button");
const letterPage = document.querySelector("#letter-page");
const backButton = document.querySelector("#back-button");
const songPlayer = document.querySelector("#song-player");

document.querySelectorAll(".year").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

envelopeButton.addEventListener("click", () => {
  letterPage.hidden = false;
  envelopeButton.setAttribute("aria-expanded", "true");
  songPlayer.src = "https://www.youtube-nocookie.com/embed/Pdd68YyFbCQ?autoplay=1&playsinline=1&rel=0";
  letterPage.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
});

backButton.addEventListener("click", () => {
  songPlayer.removeAttribute("src");
  letterPage.hidden = true;
  envelopeButton.setAttribute("aria-expanded", "false");
  document.querySelector("#greeting").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
  envelopeButton.focus();
});
