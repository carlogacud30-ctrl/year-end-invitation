const mailbox = document.querySelector(".mailbox");
const openButton = document.getElementById("openInvite");
const invitation = document.getElementById("invitation");
const hint = document.getElementById("tapHint");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("soundToggle");
let opened = false;

function updateMusicButton() {
  const playing = !music.paused;
  musicToggle.querySelector("span").textContent = playing ? "Music on" : "Music off";
  musicToggle.setAttribute("aria-pressed", String(playing));
}

function tryPlayMusic() {
  // Called directly from a visitor's click/tap to satisfy mobile autoplay rules.
  const playAttempt = music.play();
  if (playAttempt && typeof playAttempt.then === "function") {
    playAttempt.then(updateMusicButton).catch(() => {
      updateMusicButton();
      hint.textContent = "INVITATION OPENED — TAP MUSIC IF YOU'D LIKE TO LISTEN ♫";
    });
  } else {
    updateMusicButton();
  }
}

openButton.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  mailbox.classList.add("open");
  document.body.classList.add("invite-open");
  invitation.classList.add("show");
  invitation.setAttribute("aria-hidden", "false");
  hint.textContent = "WELCOME — YOUR INVITATION IS INSIDE ✦";
  tryPlayMusic();
  window.setTimeout(() => invitation.scrollIntoView({ behavior: "smooth", block: "start" }), 650);
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); } catch (error) { /* A browser may block playback or the file may be missing. */ }
  } else {
    music.pause();
  }
  updateMusicButton();
});

music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);
music.addEventListener("ended", updateMusicButton);
music.addEventListener("error", () => {
  updateMusicButton();
  console.warn("Music could not be loaded. Check that assets/christmas.m4a exists and is a valid audio file.");
});

// Create lightweight snowflakes with varied speed, size and sideways drift.
const snowLayer = document.getElementById("snowfall");
const snowToggle = document.getElementById("snowToggle");
const snowGlyphs = ["❄", "❅", "❆", "·"];
for (let i = 0; i < 54; i++) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = snowGlyphs[Math.floor(Math.random() * snowGlyphs.length)];
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${6 + Math.random() * 13}px`;
  flake.style.animationDuration = `${9 + Math.random() * 17}s`;
  flake.style.animationDelay = `${-Math.random() * 24}s`;
  flake.style.setProperty("--drift", `${-65 + Math.random() * 130}px`);
  snowLayer.appendChild(flake);
}
let snowOn = true;
snowToggle.addEventListener("click", () => {
  snowOn = !snowOn;
  snowLayer.style.display = snowOn ? "block" : "none";
  snowToggle.querySelector("span").textContent = snowOn ? "Snow on" : "Snow off";
});
