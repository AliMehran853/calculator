import { useEffect, useState } from "react";

import Display from "./Display";
import Keypad from "./Keypad";

import { calculate } from "./utils/calculator";
import { formatNumber } from "./utils/formatNumber";
import { playKeySound } from "./utils/sound";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [firstValue, setFirstValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForValue, setWaitingForValue] = useState(false);
  const [expression, setExpression] = useState("");

  const inputNumber = (number) => {
    if (
      display === "Error" ||
      display === "Cannot divide by zero"
    ) {
      setDisplay(number);
      setWaitingForValue(false);
      setExpression("");
      return;
    }

    if (waitingForValue) {
      setDisplay(number);
      setWaitingForValue(false);
      return;
    }

    if (display === "-") {
      setDisplay(`-${number}`);
      return;
    }

    if (display === "0") {
      setDisplay(number);
      return;
    }

    setDisplay((current) => `${current}${number}`);
  };

  const inputDecimal = () => {
    if (
      display === "Error" ||
      display === "Cannot divide by zero"
    ) {
      setDisplay("0.");
      setWaitingForValue(false);
      setExpression("");
      return;
    }

    if (waitingForValue) {
      setDisplay("0.");
      setWaitingForValue(false);
      return;
    }

    if (display === "-") {
      setDisplay("-0.");
      return;
    }

    if (!display.includes(".")) {
      setDisplay((current) => `${current}.`);
    }
  };

  const clearCalculator = () => {
    setDisplay("0");
    setFirstValue(null);
    setOperator(null);
    setWaitingForValue(false);
    setExpression("");
  };

  const deleteLast = () => {
    if (
      display === "Error" ||
      display === "Cannot divide by zero"
    ) {
      clearCalculator();
      return;
    }

    if (waitingForValue && firstValue !== null) {
      return;
    }

    setDisplay((current) => {
      if (current === "-") {
        return "0";
      }

      if (current.length <= 1) {
        return "0";
      }

      const next = current.slice(0, -1);

      if (next === "-" || next === "") {
        return "0";
      }

      return next;
    });
  };

  const percentage = () => {
    if (
      display === "-" ||
      display === "Error" ||
      display === "Cannot divide by zero"
    ) {
      return;
    }

    if (/^-?\d+$/.test(display)) {
      try {
        const value = BigInt(display);

        if (value % 100n === 0n) {
          setDisplay((value / 100n).toString());
          return;
        }

        const negative = value < 0n;
        const absolute = negative ? -value : value;

        const integerPart = absolute / 100n;
        const remainder = absolute % 100n;

        setDisplay(
          `${negative ? "-" : ""}${integerPart}.${remainder
            .toString()
            .padStart(2, "0")}`
        );

        return;
      } catch {
        return;
      }
    }

    const value = Number(display);

    if (!Number.isFinite(value)) {
      return;
    }

    setDisplay(formatNumber(value / 100));
  };

  const chooseOperator = (nextOperator) => {
    /*
     * First minus = negative number.
     */
    if (
      nextOperator === "−" &&
      firstValue === null &&
      operator === null &&
      display === "0"
    ) {
      setDisplay("-");
      setWaitingForValue(false);
      return;
    }

    /*
     * Replace current operator.
     */
    if (waitingForValue && firstValue !== null) {
      setOperator(nextOperator);

      setExpression(
        `${formatNumber(firstValue)} ${nextOperator}`
      );

      return;
    }

    if (display === "-") {
      return;
    }

    const currentValue = display;

    if (firstValue !== null && operator) {
      const result = calculate(
        firstValue,
        currentValue,
        operator
      );

      setDisplay(result);
      setFirstValue(result);

      setExpression(
        `${formatNumber(result)} ${nextOperator}`
      );
    } else {
      setFirstValue(currentValue);

      setExpression(
        `${formatNumber(currentValue)} ${nextOperator}`
      );
    }

    setOperator(nextOperator);
    setWaitingForValue(true);
  };

  const equals = () => {
    if (
      firstValue === null ||
      operator === null ||
      waitingForValue ||
      display === "-" ||
      display === ""
    ) {
      return;
    }

    const secondValue = display;

    const result = calculate(
      firstValue,
      secondValue,
      operator
    );

    setExpression(
      `${formatNumber(firstValue)} ${operator} ${formatNumber(
        secondValue
      )}`
    );

    setDisplay(result);

    setFirstValue(null);
    setOperator(null);
    setWaitingForValue(true);
  };

  /*
   * =========================================================
   * Calculator command handler
   * =========================================================
   */

  const handleKeyPress = (key) => {
    if (/^\d$/.test(key)) {
      inputNumber(key);
      return;
    }

    if (key === ".") {
      inputDecimal();
      return;
    }

    if (key === "AC") {
      clearCalculator();
      return;
    }

    if (key === "⌫") {
      deleteLast();
      return;
    }

    if (key === "%") {
      percentage();
      return;
    }

    if (["÷", "×", "−", "+"].includes(key)) {
      chooseOperator(key);
      return;
    }

    if (key === "=") {
      equals();
    }
  };

  /*
   * =========================================================
   * Physical keyboard support
   * =========================================================
   */

  useEffect(() => {
    const handleKeyboard = (event) => {
      const { key } = event;

      /*
       * Numbers
       */
      if (/^\d$/.test(key)) {
        event.preventDefault();
        playKeySound("number");
        handleKeyPress(key);
        return;
      }

      /*
       * Decimal
       */
      if (key === ".") {
        event.preventDefault();
        playKeySound("number");
        handleKeyPress(".");
        return;
      }

      /*
       * Add
       */
      if (key === "+") {
        event.preventDefault();
        playKeySound("operator");
        handleKeyPress("+");
        return;
      }

      /*
       * Subtract
       *
       * Both normal "-" and calculator "−"
       * are supported.
       */
      if (key === "-" || key === "−") {
        event.preventDefault();
        playKeySound("operator");
        handleKeyPress("−");
        return;
      }

      /*
       * Multiply
       *
       * Supports:
       * ×
       * *
       */
      if (key === "*" || key === "×") {
        event.preventDefault();
        playKeySound("operator");
        handleKeyPress("×");
        return;
      }

      /*
       * Divide
       *
       * Supports:
       * /
       * ÷
       */
      if (key === "/" || key === "÷") {
        event.preventDefault();
        playKeySound("operator");
        handleKeyPress("÷");
        return;
      }

      /*
       * Percentage
       */
      if (key === "%") {
        event.preventDefault();
        playKeySound("function");
        handleKeyPress("%");
        return;
      }

      /*
       * Backspace
       */
      if (key === "Backspace") {
        event.preventDefault();
        playKeySound("function");
        handleKeyPress("⌫");
        return;
      }

      /*
       * Escape = Clear
       */
      if (key === "Escape") {
        event.preventDefault();
        playKeySound("clear");
        handleKeyPress("AC");
        return;
      }

      /*
       * Enter / =
       */
      if (key === "Enter" || key === "=") {
        event.preventDefault();
        playKeySound("equals");
        handleKeyPress("=");
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyboard
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  });

  return (
    <section
      id="calculator"
      className="
        relative
        z-10
        w-full
        max-w-[430px]
      "
      aria-label="Calculator"
    >
      <div
        className="
          calc-surface
          relative
          overflow-hidden
          rounded-[2rem]
          p-3
          sm:rounded-[2.25rem]
          sm:p-4
        "
      >
        {/* Top highlight */}

        <div
          className="
            pointer-events-none
            absolute
            inset-x-12
            top-0
            h-px
            bg-linear-to-r
            from-transparent
            via-emerald-300/35
            to-transparent
          "
        />

        {/* Top ambient glow */}

        <div
          className="
            pointer-events-none
            absolute
            -right-24
            -top-24
            h-64
            w-64
            rounded-full
            bg-emerald-500/8
            blur-[90px]
          "
        />

        {/* Bottom ambient glow */}

        <div
          className="
            pointer-events-none
            absolute
            -bottom-28
            -left-24
            h-56
            w-56
            rounded-full
            bg-emerald-900/10
            blur-[85px]
          "
        />

        <div className="relative">
          <Display
            expression={expression}
            value={display}
          />

          <Keypad
            onKeyPress={handleKeyPress}
          />
        </div>
      </div>
    </section>
  );
}

export default Calculator;