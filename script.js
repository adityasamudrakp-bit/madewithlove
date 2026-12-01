const opening = document.getElementById("opening");
const giftButton = document.getElementById("giftButton");
const story = document.getElementById("story");
const videoSection = document.getElementById("videoSection");
const video = document.getElementById("memoryVideo");
const videoError = document.getElementById("videoError");
const replayVideoButton = document.getElementById("videoReplayButton");
const music = document.getElementById("backgroundMusic");
const originalVideoParent = video.parentElement;
let started = false;
let replayMode = false;
let firstVideoFinished = false;
let musicStarted = false;

function stopMusic() {
  music.pause();
  music.currentTime = 0;
  musicStarted = false;
}

async function startMusic() {
  music.currentTime = 0;
  try {
    await music.play();
    musicStarted = true;
  } catch (error) {
    // iOS Safari may block delayed autoplay. The next real scroll/tap retries it.
    musicStarted = false;
  }
}

function openGift() {
  if (started) return;
  started = true;
  replayMode = false;
  firstVideoFinished = false;
  stopMusic();
  giftButton.classList.add("opening-now");
  giftButton.disabled = true;
  story.style.display = "block";
  story.classList.add("visible");
  videoError.style.display = "none";
  replayVideoButton.hidden = true;
  videoSection.classList.remove("finished", "replay-mode");
  video.currentTime = 0;
  document.body.appendChild(video);
  video.classList.add("opening-reveal");
  const playPromise = video.play();
  requestAnimationFrame(() => requestAnimationFrame(() => video.classList.add("reveal-full")));
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => { videoError.style.display = "flex"; });
  }
  window.setTimeout(() => {
    opening.style.transition = "opacity .45s ease";
    opening.style.opacity = "0";
  }, 650);
  window.setTimeout(() => { opening.style.display = "none"; }, 1150);
}

giftButton.addEventListener("click", openGift);

video.addEventListener("ended", () => {
  originalVideoParent.appendChild(video);
  video.classList.remove("opening-reveal", "reveal-full");
  videoSection.classList.add("finished");
  replayVideoButton.hidden = false;

  if (replayMode) {
    replayMode = false;
    // Music resumes from the beginning after the replayed video ends.
    startMusic();
  } else {
    firstVideoFinished = true;
    // Music is triggered by the visitor's scroll gesture into the letter.
  }
  window.scrollTo({ top: videoSection.offsetTop, behavior: "smooth" });
});

replayVideoButton.addEventListener("click", async () => {
  stopMusic();
  replayMode = true;
  replayVideoButton.hidden = true;
  videoSection.classList.remove("finished");
  videoSection.classList.add("replay-mode");
  video.currentTime = 0;
  try {
    await video.play();
  } catch (error) {
    videoError.style.display = "flex";
  }
});

// Start the soundtrack on the visitor's first scroll after the initial film.
// If iOS blocks it, a later touch/scroll retries without adding a music toggle.
function tryStartMusicFromInteraction() {
  if (firstVideoFinished && !replayMode && !musicStarted) startMusic();
}
window.addEventListener("scroll", tryStartMusicFromInteraction, { passive: true });
window.addEventListener("touchstart", tryStartMusicFromInteraction, { passive: true });

video.addEventListener("error", () => {
  videoError.style.display = "flex";
  videoError.querySelector("small").textContent = "Pastikan file memories.mp4 tersedia di folder assets.";
});

document.getElementById("replayButton").addEventListener("click", () => {
  stopMusic();
  video.pause();
  video.currentTime = 0;
  originalVideoParent.appendChild(video);
  video.classList.remove("opening-reveal", "reveal-full");
  videoSection.classList.remove("finished", "replay-mode");
  replayVideoButton.hidden = true;
  firstVideoFinished = false;
  replayMode = false;
  story.classList.remove("visible");
  story.style.display = "none";
  opening.style.display = "block";
  opening.style.opacity = "1";
  opening.style.transition = "";
  giftButton.classList.remove("opening-now");
  giftButton.disabled = false;
  started = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealTargets = document.querySelectorAll(".letter-section .kicker,.letter-section h1,.letter-section .divider,.letter-section .letter,.letter-section .signature,.gallery-section .reveal,.closing-section .closing-final,.closing-section .replay-button");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
  }), { threshold: .12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("is-visible"));
}

document.querySelectorAll(".photo-frame img").forEach(image => {
  image.addEventListener("load", () => image.parentElement.classList.add("has-photo"));
  if (image.complete && image.naturalWidth > 0) image.parentElement.classList.add("has-photo");
});


// ------------------------------------------------------------
// SPARKS email automation
// Configure these three EmailJS values before publishing.
// Keep the recipient addresses fixed in the EmailJS template's
// "To Email" field, not in editable visitor-facing form fields.
// ------------------------------------------------------------
const SPARKS_EMAILJS_PUBLIC_KEY = "AmFythyUcLQYIH8fW";
const SPARKS_EMAILJS_SERVICE_ID = "service_sparks";
const SPARKS_EMAILJS_TEMPLATE_ID = "template_bd2i1ub";

const sparksButton = document.getElementById("sparksButton");
const sparksNotice = document.getElementById("sparksNotice");

function showSparksNotice(message, isError = false) {
  sparksNotice.textContent = message;
  sparksNotice.hidden = false;
  sparksNotice.style.color = isError ? "#e7a0a0" : "#e8d9b4";
}

function getCurrentGPSPosition() {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("GPS location is not available in this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      resolve,
      (error) => {
        const messages = {
          1: "Location permission was not granted.",
          2: "Your location could not be detected. Please try again.",
          3: "Location request timed out. Please try again."
        };
        reject(new Error(messages[error.code] || "Unable to detect your location."));
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  });
}

sparksButton.addEventListener("click", async () => {
  // Capture the timestamp immediately, at the moment the button is tapped.
  const clickedAt = new Date();
  const formattedTime = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "long"
  }).format(clickedAt);

  if (
    !window.emailjs ||
    SPARKS_EMAILJS_PUBLIC_KEY.startsWith("YOUR_") ||
    SPARKS_EMAILJS_SERVICE_ID.startsWith("YOUR_") ||
    SPARKS_EMAILJS_TEMPLATE_ID.startsWith("YOUR_")
  ) {
    showSparksNotice("SPARKS is almost ready — email setup is still needed.", true);
    return;
  }

  sparksButton.disabled = true;
  showSparksNotice("Sending your spark...");

  try {
    // The browser asks for GPS permission after the visitor taps SPARKS.
    const position = await getCurrentGPSPosition();
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    const mapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;
    const locationText = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}\n${mapsLink}`;

    // EmailJS public browser key is intended for client-side use.
    // Restrict allowed origins and enable rate limits in the EmailJS dashboard.
    await window.emailjs.send(
      SPARKS_EMAILJS_SERVICE_ID,
      SPARKS_EMAILJS_TEMPLATE_ID,
      {
        subject: "someone is missing u!",
        location: locationText,
        time: formattedTime,
        message: "Kangen"
      },
      { publicKey: SPARKS_EMAILJS_PUBLIC_KEY }
    );

    showSparksNotice("Spark sent!");
  } catch (error) {
    console.error("SPARKS could not be sent:", error);
    showSparksNotice(
      error && error.message ? error.message : "Could not send your spark. Please try again.",
      true
    );
  } finally {
    sparksButton.disabled = false;
  }
});
