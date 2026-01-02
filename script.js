document.addEventListener("DOMContentLoaded", () => {
  // Fade up hero text
  document.querySelectorAll(".fade-up").forEach((el, i) => {
    setTimeout(() => el.classList.add("show"), 200 + i * 200);
  });

  // Twinkle stars
  const twinkleContainer = document.querySelector(".twinkle-stars");
  if (twinkleContainer) {
    for (let i = 0; i < 300; i++) {
      const star = document.createElement("div");
      star.className = "twinkle";
      star.style.left = Math.random() * 100 + "vw";
      star.style.top = Math.random() * 100 + "vh";
      star.style.animationDelay = Math.random() * 5 + "s";
      star.style.animationDuration = 2 + Math.random() * 3 + "s";
      twinkleContainer.appendChild(star);
    }
  }
});

/* =========================
   PASSWORD SYSTEM
========================= */
const PASSWORD = "1725"; // 🔑 GANTI DI SINI

function checkPassword() {
  const input = document.getElementById("password-input").value;
  const error = document.getElementById("error-msg");

  if (input === PASSWORD) {
    error.style.display = "none";

    setTimeout(() => {
      document.getElementById("password-screen").style.display = "none";
      document.getElementById("main-content").style.display = "block";
      startFloatingHearts();
    }, 600);
  } else {
    error.style.display = "block";
  }
}

/* =========================
   SCROLL REVEAL
========================= */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* =========================
   MUSIC PLAYER
========================= */
let currentSong = null;

function playMusic() {
  playSong(1);
}

function playSong(number) {
  if (currentSong) {
    currentSong.pause();
    currentSong.currentTime = 0;
  }

  currentSong = document.getElementById("song" + number);
  if (currentSong) {
    currentSong.play();
  }
}

/* =========================
   FLOATING HEARTS
========================= */
function startFloatingHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.animationDuration = 6 + Math.random() * 6 + "s";

    document.querySelector(".floating-hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
  }, 600);
}
