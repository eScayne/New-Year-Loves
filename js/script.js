const envelopeButton = document.querySelector("#wish-button");
const greetingPage = document.querySelector("#greeting");
const letterPage = document.querySelector("#letter-page");
const backButton = document.querySelector("#back-button");
const songPlayer = document.querySelector("#song-player");

document.querySelectorAll(".year").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

envelopeButton.addEventListener("click", () => {
  greetingPage.hidden = true;
  letterPage.hidden = false;
  envelopeButton.setAttribute("aria-expanded", "true");
  songPlayer.src = "https://www.youtube-nocookie.com/embed/Pdd68YyFbCQ?autoplay=1&playsinline=1&rel=0";
  window.scrollTo({ top: 0, behavior: "auto" });
  backButton.focus();
});

backButton.addEventListener("click", () => {
  songPlayer.removeAttribute("src");
  letterPage.hidden = true;
  greetingPage.hidden = false;
  envelopeButton.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "auto" });
  envelopeButton.focus();
});
