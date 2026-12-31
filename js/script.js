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
  songPlayer.play().catch(() => {
    // The browser may require another direct user gesture before playback.
  });
  window.scrollTo({ top: 0, behavior: "auto" });
  backButton.focus();
});

backButton.addEventListener("click", () => {
  songPlayer.pause();
  songPlayer.currentTime = 0;
  letterPage.hidden = true;
  greetingPage.hidden = false;
  envelopeButton.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "auto" });
  envelopeButton.focus();
});
