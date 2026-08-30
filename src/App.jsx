import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import Intro from "./components/Intro";
import Calculator from "./components/Calculator";

import { createIntroTimeline } from "./components/animations/intro";

import {
  prepareCalculatorAnimation,
  createCalculatorTimeline,
} from "./components/animations/calculator";

function App() {
  const appRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const root = appRef.current;

      if (!root) {
        return;
      }

      const intro = root.querySelector("#intro");
      const calculator =
        root.querySelector("#calculator");

      if (!intro || !calculator) {
        return;
      }

      prepareCalculatorAnimation(calculator);

      const introTimeline =
        createIntroTimeline(intro);

      const calculatorTimeline =
        createCalculatorTimeline(calculator);

      const master = gsap.timeline();

      master
        .add(introTimeline)
        .add(calculatorTimeline);
    }, appRef);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <main
      ref={appRef}
      className="
        relative
        flex
        h-dvh
        w-full
        items-center
        justify-center
        overflow-hidden
        px-3
        sm:px-4
      "
    >
      <Calculator />
      <Intro />
    </main>
  );
}

export default App;
