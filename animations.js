// Click animations for the copy and generate icons.
// The outer block keeps these names out of app.js.
{
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Restarts the animation if the element is already playing one.
  const play = (element, keyframes, duration) => {
    element.getAnimations().forEach((animation) => animation.cancel());
    element.style.transformBox = "fill-box";
    element.style.transformOrigin = "center";
    element.animate(keyframes, { duration });
  };

  // ----- Copy: sheets merge, checkmark draws, sheets spring back -----

  const COPY_DURATION = 1600;
  const copyButton = document.querySelector("#copy");

  // direction 1 moves a sheet down and right, -1 moves it up and left
  const sheetKeyframes = (direction) => {
    const merged = `translate(${3 * direction}px, ${3 * direction}px) scale(0.6)`;
    const overshoot = `translate(${-direction}px, ${-direction}px) scale(1.05)`;
    return [
      { offset: 0, transform: "none", opacity: 1, easing: "ease-in" },
      { offset: 0.2, transform: merged, opacity: 0 },
      { offset: 0.8, transform: merged, opacity: 0, easing: "ease-out" },
      { offset: 0.93, transform: overshoot, opacity: 1 },
      { offset: 1, transform: "none", opacity: 1 },
    ];
  };

  const checkKeyframes = [
    { offset: 0, strokeDashoffset: 1, opacity: 0, transform: "none" },
    { offset: 0.15, strokeDashoffset: 1, opacity: 0, transform: "none" },
    { offset: 0.16, strokeDashoffset: 1, opacity: 1, transform: "none", easing: "ease-out" },
    { offset: 0.4, strokeDashoffset: 0, opacity: 1, transform: "none" },
    { offset: 0.8, strokeDashoffset: 0, opacity: 1, transform: "none" },
    { offset: 0.9, strokeDashoffset: 0, opacity: 0, transform: "scale(0.6)" },
    { offset: 1, strokeDashoffset: 0, opacity: 0, transform: "scale(0.6)" },
  ];

  const ringKeyframes = [
    { offset: 0, transform: "scale(0.4)", opacity: 0 },
    { offset: 0.15, transform: "scale(0.4)", opacity: 0 },
    { offset: 0.18, transform: "scale(0.45)", opacity: 1, easing: "ease-out" },
    { offset: 0.45, transform: "scale(1.1)", opacity: 0 },
    { offset: 1, transform: "scale(1.1)", opacity: 0 },
  ];

  const playCopyAnimation = () => {
    if (reducedMotion.matches) return;

    play(copyButton.querySelector(".fx-back"), sheetKeyframes(1), COPY_DURATION);
    play(copyButton.querySelector(".fx-front"), sheetKeyframes(-1), COPY_DURATION);
    play(copyButton.querySelector(".fx-check"), checkKeyframes, COPY_DURATION);
    play(copyButton.querySelector(".fx-ring"), ringKeyframes, COPY_DURATION);
  };

  // ----- Generate: die hops, spins and lands on a new face -----

  const ROLL_DURATION = 900;
  const generateButton = document.querySelector("#generate");
  const die = generateButton.querySelector(".fx-die");
  const pips = die.querySelectorAll("circle");

  // Which pips each face shows, by their order in index.html:
  // 0   1
  // 2 3 4
  // 5   6
  const FACES = {
    1: [3],
    2: [1, 5],
    3: [1, 3, 5],
    4: [0, 1, 5, 6],
    5: [0, 1, 3, 5, 6],
    6: [0, 1, 2, 4, 5, 6],
  };

  let currentFace = 5;
  let faceTimers = [];

  // Shows a random face that is neither the current one nor startFace,
  // so a roll never lands on the face it started from.
  const showNewFace = (startFace) => {
    const options = Object.keys(FACES)
      .map(Number)
      .filter((face) => face !== currentFace && face !== startFace);
    currentFace = options[Math.floor(Math.random() * options.length)];
    pips.forEach((pip, index) => {
      pip.setAttribute("opacity", FACES[currentFace].includes(index) ? 1 : 0);
    });
  };

  const rollKeyframes = [
    { offset: 0, transform: "translateY(0) rotate(0deg) scale(1, 1)", easing: "ease-out" },
    { offset: 0.35, transform: "translateY(-6px) rotate(200deg) scale(1.05, 1.05)", easing: "ease-in" },
    { offset: 0.7, transform: "translateY(0) rotate(360deg) scale(1, 1)" },
    { offset: 0.8, transform: "translateY(1.5px) rotate(360deg) scale(1.15, 0.8)" },
    { offset: 0.9, transform: "translateY(-1px) rotate(360deg) scale(0.95, 1.06)" },
    { offset: 1, transform: "translateY(0) rotate(360deg) scale(1, 1)" },
  ];

  const playRollAnimation = () => {
    if (reducedMotion.matches) return;

    faceTimers.forEach(clearTimeout);
    const startFace = currentFace;
    faceTimers = [0.2, 0.4, 0.6].map((offset) =>
      setTimeout(() => showNewFace(startFace), offset * ROLL_DURATION),
    );
    play(die, rollKeyframes, ROLL_DURATION);
  };

  copyButton.addEventListener("click", playCopyAnimation);
  generateButton.addEventListener("click", playRollAnimation);
}
