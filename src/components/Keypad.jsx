import Key from "./Key";

const keys = [
  { label: "AC", type: "clear" },
  { label: "⌫", type: "function" },
  { label: "%", type: "function" },
  { label: "÷", type: "operator" },

  { label: "7" },
  { label: "8" },
  { label: "9" },
  { label: "×", type: "operator" },

  { label: "4" },
  { label: "5" },
  { label: "6" },
  { label: "−", type: "operator" },

  { label: "1" },
  { label: "2" },
  { label: "3" },
  { label: "+", type: "operator" },

  { label: "0", wide: true },
  { label: "." },
  { label: "=", type: "equals" },
];

function Keypad({ onKeyPress }) {
  return (
    <div
      className="
        calculator-keypad
        grid
        grid-cols-4
        gap-2
        sm:gap-2.5
      "
    >
      {keys.map((key, index) => (
        <Key
          key={`${key.label}-${index}`}
          {...key}
          onClick={onKeyPress}
        />
      ))}
    </div>
  );
}

export default Keypad;