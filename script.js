
// =====================================
// A LITTLE WORLD OF DEB
// Interactive website functionality
// =====================================

// 1. COLLECTION CONTENT

const collections = {
  coffee: {
    eyebrow: "THE EVERYDAY COLLECTION",
    title: "The Coffee Diaries",
    text: "A good cup of coffee, a slow morning, a little sweetness and something delicious to end the day. Tiramisu, cheesecake and all the desserts you could possibly want. Here's to all the little rituals that make you happy."
  },

  sky: {
    eyebrow: "THE OUTDOORS COLLECTION",
    title: "A Sky Full of Dreams",
    text: "For the sunsets you stop to admire, the skies you never get tired of looking at and the mountains that make you feel something. May you always have somewhere beautiful to look up to, and somewhere wonderful to go."
  },

  gym: {
    eyebrow: "THE DISCIPLINE COLLECTION",
    title: "The Strong One",
    text: "For every early morning, every workout, every goal and every little bit of progress. I hope you never lose that ambition of yours. Keep showing up for yourself. There are so many things waiting for you."
  },

  artist: {
    eyebrow: "THE CREATIVE COLLECTION",
    title: "The Artist in You",
    text: "The voice that sings, the words that you write, the food you cook and the bouquets you make with so much love. You have this beautiful ability to create things that make other people happy. I hope you never stop."
  },

  cinema: {
    eyebrow: "THE CINEMA COLLECTION",
    title: "His Cinema Club",
    text: "A little love for OK Jaanu, Shraddha Kapoor and all those movie moments that stay with you. Here's to the romantic, cinematic side of you. Some stories are special because of the way they make us feel."
  },

  food: {
    eyebrow: "THE COMFORT COLLECTION",
    title: "The Comfort Menu",
    text: "Burger King. Belgian Waffle. Burgers. Diet Coke. Cheesecake. And, of course, the amazing food you make yourself. If happiness had a menu, I think yours would look something like this."
  }
};


// 2. OPEN COLLECTION MODALS

const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll("[data-modal]").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.modal;
    const content = collections[key];

    if (!content) return;

    modalEyebrow.textContent = content.eyebrow;
    modalTitle.textContent = content.title;
    modalText.textContent = content.text;

    modalOverlay.classList.add("active");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  });
});

function closeModal() {
  modalOverlay.classList.remove("active");
  modalOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", event => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});


// 3. ESCAPE KEY TO CLOSE MODALS

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
    closeLetter();
  }
});


// 4. LETTER REVEAL

const openLetterButton = document.getElementById("openLetter");
const closeLetterButton = document.getElementById("closeLetter");
const letterPaper = document.getElementById("letterPaper");

function openLetter() {
  letterPaper.classList.add("open");
  letterPaper.setAttribute("aria-hidden", "false");
  openLetterButton.style.display = "none";

  setTimeout(() => {
    letterPaper.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 150);
}

function closeLetter() {
  if (!letterPaper.classList.contains("open")) return;

  letterPaper.classList.remove("open");
  letterPaper.setAttribute("aria-hidden", "true");
  openLetterButton.style.display = "inline-flex";
}

openLetterButton.addEventListener("click", openLetter);
closeLetterButton.addEventListener("click", closeLetter);


// 5. READING PROGRESS BAR

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

  progressBar.style.width = progress + "%";
});


// 6. MUSIC BUTTON

const musicButton = document.getElementById("musicButton");
const musicText = document.getElementById("musicText");

let musicOpened = false;

musicButton.addEventListener("click", () => {
  if (!musicOpened) {
    window.open(
      "https://open.spotify.com/search/Lana%20Del%20Rey%20Young%20and%20Beautiful",
      "_blank",
      "noopener,noreferrer"
    );

    musicOpened = true;
    musicText.textContent = "Song opened ♡";
  } else {
    window.open(
      "https://open.spotify.com/search/Lana%20Del%20Rey%20Young%20and%20Beautiful",
      "_blank",
      "noopener,noreferrer"
    );
  }
});


// 7. FOOTER YEAR AND PAGE READY

document.addEventListener("DOMContentLoaded", () => {
  console.log("A little world of Deb is ready ♡");
});
