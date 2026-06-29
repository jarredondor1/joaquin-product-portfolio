const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector(".site-header");
const heroHeadline = document.querySelector("#hero-title");
const sections = document.querySelectorAll(".product-flow-section, #evidence");
const processSection = document.querySelector(".product-flow-section");
const processTrack = document.querySelector(".po-flow");
const processSteps = document.querySelectorAll(".po-flow article");
const evidenceCards = document.querySelectorAll(".case-card");

let heroAnimated = false;
let processLinePath = null;
let processLineTrigger = null;

function updateHeaderState() {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 60);
}

function splitHeadlineWords() {
  if (!heroHeadline) return [];

  const text = heroHeadline.textContent.trim();
  if (!text) return [];

  heroHeadline.setAttribute("aria-label", text);
  heroHeadline.textContent = "";

  const words = text.split(/\s+/);
  words.forEach((word, index) => {
    const wrapper = document.createElement("span");
    wrapper.className = "headline-word";
    wrapper.setAttribute("aria-hidden", "true");
    wrapper.textContent = word;
    heroHeadline.appendChild(wrapper);

    if (index < words.length - 1) {
      heroHeadline.appendChild(document.createTextNode(" "));
    }
  });

  return heroHeadline.querySelectorAll(".headline-word");
}

function animateHeroHeadline() {
  const words = splitHeadlineWords();
  if (!words.length || reduceMotion.matches || !window.gsap) return;

  gsap.from(words, {
    opacity: 0,
    y: 20,
    duration: 0.6,
    stagger: 0.08,
    ease: "power2.out",
  });

  heroAnimated = true;
}

function buildProcessLine() {
  if (!processTrack || processSteps.length < 2) return;

  let svg = processTrack.querySelector(".process-line-svg");
  if (!svg) {
    svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("process-line-svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");

    processLinePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    processLinePath.classList.add("process-line-path");
    processLinePath.setAttribute("fill", "none");
    svg.appendChild(processLinePath);
    processTrack.prepend(svg);
  } else {
    processLinePath = svg.querySelector(".process-line-path");
  }

  const trackWidth = processTrack.scrollWidth;
  const trackHeight = processTrack.clientHeight;
  const trackRect = processTrack.getBoundingClientRect();
  const points = Array.from(processSteps).map((step) => {
    const rect = step.getBoundingClientRect();
    return {
      x: rect.left - trackRect.left + processTrack.scrollLeft + rect.width / 2,
      y: 48,
    };
  });

  const pathData = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  svg.setAttribute("viewBox", `0 0 ${trackWidth} ${trackHeight}`);
  svg.setAttribute("width", trackWidth);
  svg.setAttribute("height", trackHeight);
  processLinePath.setAttribute("d", pathData);

  const length = processLinePath.getTotalLength();
  processLinePath.style.strokeDasharray = length;
  processLinePath.style.strokeDashoffset = reduceMotion.matches ? 0 : length;
}

function setupProcessAnimations() {
  if (!processSection || !processSteps.length || !window.gsap || !window.ScrollTrigger) return;

  buildProcessLine();

  if (reduceMotion.matches) {
    gsap.set(processSteps, { clearProps: "opacity,x" });
    if (processLinePath) gsap.set(processLinePath, { strokeDashoffset: 0 });
    return;
  }

  gsap.from(processSteps, {
    opacity: 0,
    x: -20,
    duration: 0.55,
    ease: "power2.out",
    stagger: 0.1,
    scrollTrigger: {
      trigger: processSection,
      start: "top 70%",
      once: true,
    },
  });

  if (processLinePath) {
    processLineTrigger?.kill();
    processLineTrigger = gsap.fromTo(
      processLinePath,
      { strokeDashoffset: processLinePath.getTotalLength() },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: processSection,
          start: "top 75%",
          end: "bottom 45%",
          scrub: true,
        },
      }
    );
  }
}

function setupEvidenceAnimations() {
  if (!evidenceCards.length || !window.gsap || !window.ScrollTrigger || reduceMotion.matches) return;

  gsap.from(evidenceCards, {
    opacity: 0,
    rotateY: -5,
    transformOrigin: "left center",
    duration: 0.65,
    ease: "power2.out",
    stagger: 0.12,
    scrollTrigger: {
      trigger: "#evidence",
      start: "top 72%",
      once: true,
    },
  });
}

function refreshMotionLayout() {
  if (reduceMotion.matches) {
    buildProcessLine();
    return;
  }

  buildProcessLine();
  window.ScrollTrigger?.refresh();
}

function initAnimations() {
  updateHeaderState();

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  animateHeroHeadline();
  setupProcessAnimations();
  setupEvidenceAnimations();
}

window.addEventListener("scroll", updateHeaderState, { passive: true });
window.addEventListener("resize", refreshMotionLayout);

document.addEventListener("portfolio:languagechange", () => {
  heroAnimated = false;
  animateHeroHeadline();
});

reduceMotion.addEventListener?.("change", () => {
  refreshMotionLayout();
});

initAnimations();
