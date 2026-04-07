// hero
let heroIndex = 0;

function moveSlide(i) {
  const slides = document.getElementById("slides");
  const dots = document.querySelectorAll(".dot");

  if (!slides) return;

  heroIndex = i;
  slides.style.transform = "translateX(-" + heroIndex * 100 + "%)";

  dots.forEach(dot => dot.classList.remove("active"));
  if (dots[heroIndex]) dots[heroIndex].classList.add("active");
}



// featured



const slider = document.getElementById("slider");
const card = slider.querySelector(".card");
const gap = 20;

// dynamically calculate width (better than hardcoding)
function getCardWidth() {
  return card.offsetWidth + gap;
}

function nextSlide() {
  const cardWidth = getCardWidth();

  slider.style.transition = "transform 0.5s ease";
  slider.style.transform = `translateX(-${cardWidth}px)`;

  slider.addEventListener("transitionend", function handler() {
    slider.appendChild(slider.firstElementChild);
    slider.style.transition = "none";
    slider.style.transform = "translateX(0)";
    slider.removeEventListener("transitionend", handler);
  });
}

function prevSlide() {
  const cardWidth = getCardWidth();

  slider.style.transition = "none";
  slider.prepend(slider.lastElementChild);
  slider.style.transform = `translateX(-${cardWidth}px)`;

  requestAnimationFrame(() => {
    slider.style.transition = "transform 0.5s ease";
    slider.style.transform = "translateX(0)";
  });
}

// trending
const slide = document.getElementById("tpSlider");
const gapp = 20;

// get dynamic width
function getWidth() {
  const card = slide.querySelector(".tp-card");
  return card.offsetWidth + gapp;
}

// 👉 RIGHT BUTTON
function tpNext() {
  const width = getWidth();

  slide.style.transform = `translateX(-${width}px)`;

  slide.addEventListener("transitionend", function handler() {
    slide.appendChild(slide.firstElementChild);

    slide.style.transition = "none";
    slide.style.transform = "translateX(0)";

    // force reflow (important fix)
    slide.offsetHeight;

    slide.style.transition = "transform 0.5s ease";

    slide.removeEventListener("transitionend", handler);
  });
}

// 👉 LEFT BUTTON
function tpPrev() {
  const width = getWidth();

  slide.style.transition = "none";
  slide.prepend(slide.lastElementChild);
  slide.style.transform = `translateX(-${width}px)`;

  // smooth animation
  requestAnimationFrame(() => {
    slide.style.transition = "transform 0.5s ease";
    slide.style.transform = "translateX(0)";
  });
}


