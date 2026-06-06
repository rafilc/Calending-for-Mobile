// sounds.js — Audio for Berry Cal Mobile
const ambient = new Audio('./assets/ambient.mp3');
ambient.loop = true;
ambient.volume = 0.8;

let ambientOn = false;

// ── Mobile Safe Event Listener Initialization ──
document.addEventListener("DOMContentLoaded", () => {
  const muteBtn = document.getElementById("muteBtn");
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      // Human interaction context unlocked! Mobile browsers allow play() now.
      toggleAmbient();
    });
  }
});

// ── Click and chime ──
function playClick() {
  const s = new Audio('./assets/click.mp3');
  s.volume = 0.85;
  s.play().catch(e => console.log("click error:", e));
}

function playChime() {
  const s = new Audio('./assets/chime.mp3');
  s.volume = 0.9;
  s.play().catch(e => console.log("chime error:", e));
}

function startAmbient() {
  ambient.play()
    .then(() => {
      ambientOn = true;
      updateMuteBtn();
    })
    .catch(e => console.log("ambient activation blocked by device:", e));
}

function stopAmbient() {
  ambient.pause();
  // Optional: comment out the line below if you want the song to resume where it left off, 
  // instead of restarting from the beginning every time they unmute.
  ambient.currentTime = 0; 
  ambientOn = false;
  updateMuteBtn();
}

function toggleAmbient() {
  if (ambientOn) {
    stopAmbient();
  } else {
    startAmbient();
  }
}

function updateMuteBtn() {
  const btn = document.getElementById("muteBtn");
  // Updated text content to align nicely with the modern crystalline mobile theme!
  if (btn) btn.textContent = ambientOn ? "🔊" : "🔇";
}