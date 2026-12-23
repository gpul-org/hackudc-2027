const rollMs = 1100;
const digitStaggerMs = 45;

/**
 * Spins the digits of every RollingNumber inside `root` once. The plain digits
 * come back when it ends, or as soon as `signal` aborts.
 */
export function rollNumber(root: HTMLElement, signal: AbortSignal) {
  const easing = getComputedStyle(document.documentElement)
    .getPropertyValue("--ease-out")
    .trim();

  const animations = Array.from(
    root.querySelectorAll<HTMLElement>("[data-stat-reel]"),
    (reel, index) => {
      const row = 100 / reel.childElementCount;
      // One full turn before landing on the digit.
      const end = (10 + Number(reel.dataset.statDigit)) * row;
      return reel.animate(
        { transform: ["translateY(0)", `translateY(-${end}%)`] },
        {
          duration: rollMs,
          delay: index * digitStaggerMs,
          easing,
          fill: "both",
        },
      );
    },
  );
  if (!animations.length) return;

  const finish = () => {
    root.removeAttribute("data-rolling");
    animations.forEach((animation) => animation.cancel());
  };
  root.setAttribute("data-rolling", "");
  signal.addEventListener("abort", finish, { once: true });
  Promise.all(animations.map(({ finished }) => finished)).then(finish, () => {
    // Cancelled: `finish` has already run.
  });
}
