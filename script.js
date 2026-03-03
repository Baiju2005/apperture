gsap.registerPlugin(ScrollTrigger);
const blades = document.querySelectorAll(".shutter-blade");

blades.forEach((blade) => {
  const rotationValue = getComputedStyle(blade).getPropertyValue("--r");
  gsap.set(blade, { rotation: rotationValue });
});

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero-section",
    start: "top top",
    end: "+=150% top",
    scrub: 1,
    pin: true,
    anticipatePin: 1,
  },
});

tl.to(blades, {
  rotation: "+=110",
  x: (i) => Math.cos(((i * 60 - 30) * Math.PI) / 180) * 700,
  y: (i) => Math.sin(((i * 60 - 30) * Math.PI) / 180) * 700,
  opacity: 0,
  stagger: { each: 0.1, from: "start" },
  duration: 2,
  ease: "power2.inOut",
})
  .to(
    ".logo-container",
    {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: "back.out(1.5)",
    },
    "-=1.3",
  )
  .to(
    ".content-box",
    {
      opacity: 1, // Keep it visible but we can shift it
      x: 20,
      duration: 1,
    },
    0,
  );

// Expertise Section Animation Logic
const expTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".expertise-section",
    start: "top 70%", // Starts when the section is 70% from the top of the viewport
  },
});

// 1. Animate the Header
expTl.from(".expertise-header", {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
});

// 2. Staggered reveal of the cards
expTl.from(
  ".expertise-card",
  {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15, // Creates the one-by-one professional reveal
    ease: "power2.out",
  },
  "-=0.5",
); // Starts slightly before the header finishesdew


// --- Page Load Transition Logic ---
window.addEventListener("load", () => {
  const transitionTl = gsap.timeline();

  // 1. Animate the loader line first
  transitionTl.to(".loader-line", {
    scaleX: 1,
    duration: 0.6,
    ease: "power2.inOut"
  })
  // 2. Slide the columns UP to reveal the home page
  .to(".transition-column", {
    y: "-100%",
    duration: 1,
    stagger: 0.1,
    ease: "expo.inOut"
  })
  // 3. Fade out the loader
  .to(".transition-logo", {
    opacity: 0,
    duration: 0.3
  }, "-=0.8")
  // 4. Finally, trigger your Shutter and Content reveal
  .from(".hero-section", {
    opacity: 0,
    y: 20,
    duration: 1
  }, "-=0.5");
});

// --- Function to Trigger Transition on Link Clicks (Optional) ---
function changePage(url) {
  gsap.to(".transition-column", {
    y: "0%",
    duration: 0.8,
    stagger: 0.05,
    ease: "expo.inOut",
    onComplete: () => {
      window.location.href = url;
    }
  });
}