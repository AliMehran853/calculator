import gsap from "gsap";

export function prepareCalculatorAnimation(calculator) {
  if (!calculator) {
    return;
  }

  const surface =
    calculator.querySelector(".calc-surface");

  const display =
    calculator.querySelector(".calculator-display");

  const expression =
    calculator.querySelector(".calculator-expression");

  const result =
    calculator.querySelector(".calculator-result");

  const keys =
    calculator.querySelectorAll(".calculator-key");

  gsap.set(calculator, {
    autoAlpha: 0,
    y: 40,
    scale: 0.96,
  });

  gsap.set(surface, {
    boxShadow:
      "0 25px 70px rgba(0, 0, 0, 0.42)",
  });

  gsap.set(display, {
    autoAlpha: 0,
    y: 20,
  });

  gsap.set(expression, {
    autoAlpha: 0,
    y: 8,
  });

  gsap.set(result, {
    autoAlpha: 0,
    y: 18,
    scale: 0.97,
  });

  gsap.set(keys, {
    autoAlpha: 0,
    y: 22,
    scale: 0.93,
  });
}

export function createCalculatorTimeline(calculator) {
  if (!calculator) {
    return gsap.timeline();
  }

  const surface =
    calculator.querySelector(".calc-surface");

  const display =
    calculator.querySelector(".calculator-display");

  const expression =
    calculator.querySelector(".calculator-expression");

  const result =
    calculator.querySelector(".calculator-result");

  const keys =
    calculator.querySelectorAll(".calculator-key");

  const tl = gsap.timeline();

  tl.to(calculator, {
    autoAlpha: 1,
    y: 0,
    scale: 1,
    duration: 0.85,
    ease: "power4.out",
  });

  tl.to(
    surface,
    {
      boxShadow:
        "0 35px 90px rgba(0, 0, 0, 0.52), 0 0 45px rgba(16, 185, 129, 0.07)",
      duration: 0.8,
      ease: "power2.out",
    },
    "-=0.5"
  );

  tl.to(
    display,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.55,
      ease: "power3.out",
    },
    "-=0.45"
  );

  tl.to(
    expression,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.35,
      ease: "power3.out",
    },
    "-=0.25"
  );

  tl.to(
    result,
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: "power3.out",
    },
    "-=0.2"
  );

  tl.to(
    keys,
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.48,
      stagger: {
        each: 0.035,
        from: "center",
      },
      ease: "back.out(1.45)",
    },
    "-=0.15"
  );

  return tl;
}