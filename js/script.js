const envelopeButton = document.querySelector("#wish-button");
const greetingPage = document.querySelector("#greeting");
const letterPage = document.querySelector("#letter-page");
const backButton = document.querySelector("#back-button");
const songPlayer = document.querySelector("#song-player");
const songToggle = document.querySelector("#song-toggle");
const songToggleLabel = songToggle.querySelector(".song-toggle-label");

envelopeButton.addEventListener("click", () => {
  greetingPage.hidden = true;
  letterPage.hidden = false;
  envelopeButton.setAttribute("aria-expanded", "true");
  backButton.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

songToggle.addEventListener("click", async () => {
  if (!songPlayer.paused) {
    songPlayer.pause();
    return;
  }

  try {
    await songPlayer.play();
  } catch {
    songToggleLabel.textContent = "Music unavailable — tap to try again";
    songToggle.setAttribute("aria-pressed", "false");
  }
});

songPlayer.addEventListener("play", () => {
  songToggleLabel.textContent = "Pause music";
  songToggle.setAttribute("aria-pressed", "true");
});

songPlayer.addEventListener("pause", () => {
  songToggleLabel.textContent = "Play music";
  songToggle.setAttribute("aria-pressed", "false");
});

backButton.addEventListener("click", () => {
  songPlayer.pause();
  songPlayer.currentTime = 0;
  letterPage.hidden = true;
  greetingPage.hidden = false;
  envelopeButton.setAttribute("aria-expanded", "false");
  envelopeButton.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
