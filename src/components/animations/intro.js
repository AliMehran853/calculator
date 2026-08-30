import gsap from "gsap";

export function createIntroTimeline(intro) {
  if (!intro) {
    return gsap.timeline();
  }

  const line = intro.querySelector("[data-intro-line]");
  const chars = intro.querySelectorAll("[data-intro-char]");
  const subtitle = intro.querySelector(
    "[data-intro-subtitle]"
  );
  const credit = intro.querySelector(
    "[data-intro-credit]"
  );
  const creditLabel = intro.querySelector(
    "[data-intro-credit-label]"
  );
  const creditName = intro.querySelector(
    "[data-intro-credit-name]"
  );

  if (
    !line ||
    !chars.length ||
    !subtitle ||
    !credit ||
    !creditLabel ||
    !creditName
  ) {
    return gsap.timeline();
  }

  /*
   * Initial state
   */

  gsap.set(intro, {
    autoAlpha: 1,
    pointerEvents: "auto",
  });

  gsap.set(line, {
    width: 0,
    opacity: 0,
    scaleX: 0.2,
    transformOrigin: "center",
  });

  gsap.set(chars, {
    y: 70,
    opacity: 0,
    scale: 0.88,
    rotateX: 75,
    filter: "blur(14px)",
    transformOrigin: "center bottom",
  });

  gsap.set(subtitle, {
    y: 20,
    opacity: 0,
    filter: "blur(8px)",
  });

  gsap.set(creditLabel, {
    y: 10,
    opacity: 0,
    filter: "blur(6px)",
  });

  gsap.set(creditName, {
    y: 14,
    opacity: 0,
    scale: 0.96,
    filter: "blur(7px)",
  });

  /*
   * Timeline
   */

  const tl = gsap.timeline({
    defaults: {
      overwrite: "auto",
    },
  });

  /*
   * Line reveal
   */

  tl.to(line, {
    width: 58,
    opacity: 1,
    scaleX: 1,
    duration: 0.75,
    ease: "power3.out",
  });

  /*
   * Main title
   */

  tl.to(
    chars,
    {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
      filter: "blur(0px)",
      duration: 1,
      stagger: {
        each: 0.065,
        from: "center",
      },
      ease: "power4.out",
    },
    "-=0.1"
  );

  /*
   * Subtitle
   */

  tl.to(
    subtitle,
    {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.62,
      ease: "power3.out",
    },
    "-=0.48"
  );

  /*
   * Credit
   */

  tl.to(
    creditLabel,
    {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.42,
      ease: "power3.out",
    },
    "-=0.25"
  );

  tl.to(
    creditName,
    {
      y: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      duration: 0.5,
      ease: "power3.out",
    },
    "-=0.28"
  );

  /*
   * Hold
   */

  tl.to({}, {
    duration: 0.9,
  });

  /*
   * Exit title
   */

  tl.to(chars, {
    y: -28,
    opacity: 0,
    scale: 1.035,
    filter: "blur(8px)",
    duration: 0.58,
    stagger: {
      each: 0.03,
      from: "edges",
    },
    ease: "power3.in",
  });

  /*
   * Exit subtitle
   */

  tl.to(
    subtitle,
    {
      y: -14,
      opacity: 0,
      filter: "blur(7px)",
      duration: 0.4,
      ease: "power2.in",
    },
    "<"
  );

  /*
   * Exit credit
   */

  tl.to(
    [creditLabel, creditName],
    {
      y: -9,
      opacity: 0,
      filter: "blur(6px)",
      duration: 0.36,
      stagger: 0.03,
      ease: "power2.in",
    },
    "<"
  );

  /*
   * Exit line
   */

  tl.to(
    line,
    {
      width: 0,
      opacity: 0,
      scaleX: 0.2,
      duration: 0.36,
      ease: "power2.in",
    },
    "<"
  );

  /*
   * Final fade
   */

  tl.to(
    intro,
    {
      autoAlpha: 0,
      pointerEvents: "none",
      duration: 0.68,
      ease: "power2.inOut",
    },
    "-=0.04"
  );

  return tl;
}
