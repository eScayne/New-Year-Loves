const wishButton = document.querySelector("#wish-button");
const wish = document.querySelector("#wish");
const musicButton = document.querySelector("#music-button");
const musicStatus = document.querySelector("#music-status");
const song = document.querySelector("#song");

document.querySelector("#year").textContent = new Date().getFullYear();

wishButton.addEventListener("click", () => {
  const isOpen = wishButton.getAttribute("aria-expanded") === "true";
  wish.hidden = isOpen;
  wishButton.setAttribute("aria-expanded", String(!isOpen));
  wishButton.textContent = isOpen ? "Open your little note" : "Close your little note";
});

musicButton.addEventListener("click", async () => {
  if (song.paused) {
    try {
      await song.play();
      musicButton.textContent = "Pause our song";
      musicStatus.textContent = "";
    } catch {
      musicStatus.textContent = "Add songs/new-year-song.mp3 to play music.";
    }
  } else {
    song.pause();
    musicButton.textContent = "Play our song";
  }
});

song.addEventListener("ended", () => {
  musicButton.textContent = "Play our song";
});
