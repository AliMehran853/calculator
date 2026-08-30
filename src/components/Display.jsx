import { formatNumber } from "./utils/formatNumber";

function Display({
  expression,
  value,
}) {
  const formattedValue = formatNumber(value);

  const isScientific =
    formattedValue.includes("e+");

  const isError =
    formattedValue === "Error" ||
    formattedValue === "Cannot divide by zero";

  return (
    <div
      className="
        calculator-display
        relative
        mb-3
        min-h-[164px]
        overflow-hidden
        rounded-[1.5rem]
        border
        border-white/[0.055]
        bg-black/20
        px-5
        py-5
        sm:min-h-[174px]
        sm:px-6
        sm:py-6
      "
    >
      {/* Ambient glow */}
      <div
        className="
          pointer-events-none
          absolute
          -bottom-20
          right-[-30px]
          h-44
          w-44
          rounded-full
          bg-emerald-500/[0.055]
          blur-[60px]
        "
      />

      {/* Inner highlight */}
      <div
        className="
          pointer-events-none
          absolute
          inset-x-5
          top-0
          h-px
          bg-linear-to-r
          from-transparent
          via-white/[0.08]
          to-transparent
        "
      />

      <div
        className="
          relative
          flex
          min-h-[122px]
          flex-col
          justify-end
          text-right
        "
      >
        <span
          className="
            calculator-expression
            block
            min-h-5
            truncate
            text-[0.68rem]
            font-medium
            uppercase
            text-text-muted
            opacity-0
          "
        >
          {expression || "Ready"}
        </span>

        <span
          className={`
            calculator-result
            mt-3
            block
            max-w-full
            truncate
            font-medium
            leading-none
            text-text-primary
            ${
              isError
                ? "text-[1.8rem] tracking-[-0.03em] sm:text-[2.2rem]"
                : isScientific
                  ? "text-[2rem] tracking-[-0.035em] sm:text-[2.4rem]"
                  : "text-[3.15rem] tracking-[-0.055em] sm:text-[3.5rem]"
            }
          `}
        >
          {formattedValue}
        </span>

        <div
          className="
            mt-4
            ml-auto
            h-px
            w-10
            bg-linear-to-r
            from-transparent
            to-emerald-400/35
          "
        />
      </div>
    </div>
  );
}

export default Display;