import { Delete } from "lucide-react";
import gsap from "gsap";
import { useRef } from "react";

import { playKeySound } from "./utils/sound";

function Key({
  label,
  type = "number",
  wide = false,
  onClick,
}) {
  const keyRef = useRef(null);
  const shineRef = useRef(null);

  const isDelete = label === "⌫";

  const typeClass = {
    clear: "calc-key-clear",
    function: "calc-key-function",
    operator: "calc-key-operator",
    equals: "calc-key-equals",
    number: "calc-key-number",
  }[type];

  const extraClass = isDelete
    ? "calc-key-delete"
    : "";

  const soundType =
    type === "number"
      ? "number"
      : type;

  const handlePointerEnter = () => {
    const button = keyRef.current;
    const shine = shineRef.current;

    if (!button) {
      return;
    }

    gsap.to(button, {
      y: -2,
      duration: 0.22,
      ease: "power2.out",
      overwrite: true,
    });

    if (shine) {
      gsap.fromTo(
        shine,
        {
          xPercent: -130,
          opacity: 0,
        },
        {
          xPercent: 130,
          opacity: 0.45,
          duration: 0.65,
          ease: "power2.out",
          overwrite: true,
        }
      );
    }
  };

  const handlePointerLeave = () => {
    if (!keyRef.current) {
      return;
    }

    gsap.to(keyRef.current, {
      y: 0,
      duration: 0.28,
      ease: "power3.out",
      overwrite: true,
    });
  };

  const handlePointerDown = () => {
    playKeySound(
      isDelete
        ? "function"
        : soundType
    );

    if (!keyRef.current) {
      return;
    }

    gsap.to(keyRef.current, {
      y: 1,
      scale: 0.965,
      duration: 0.08,
      ease: "power2.out",
      overwrite: true,
    });
  };

  const handlePointerUp = () => {
    if (!keyRef.current) {
      return;
    }

    gsap.to(keyRef.current, {
      y: -1,
      scale: 1.01,
      duration: 0.16,
      ease: "back.out(2)",
      overwrite: true,
    });
  };

  const handleClick = () => {
    onClick?.(label);
  };

  return (
    <button
      ref={keyRef}
      type="button"
      aria-label={
        isDelete
          ? "Delete last digit"
          : label === "AC"
            ? "Clear calculator"
            : label
      }
      className={`
        calculator-key
        calc-key
        ${typeClass}
        ${extraClass}
        ${wide ? "col-span-2" : ""}
        group
        relative
        flex
        min-h-[62px]
        items-center
        justify-center
        overflow-hidden
        rounded-[1.1rem]
        outline-none
        select-none
        focus-visible:ring-2
        focus-visible:ring-emerald-400/50
        focus-visible:ring-offset-2
        focus-visible:ring-offset-obsidian-950
        sm:min-h-[68px]
        sm:rounded-[1.2rem]
      `}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* ===================================================
          Moving light
          =================================================== */}

      <span
        ref={shineRef}
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-y-0
          left-[-40%]
          w-[35%]
          rotate-[18deg]
          bg-linear-to-r
          from-transparent
          via-white/15
          to-transparent
          opacity-0
          blur-[2px]
        "
      />

      {/* ===================================================
          Top reflection
          =================================================== */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-x-[12%]
          top-[1px]
          h-px
          bg-linear-to-r
          from-transparent
          via-white/10
          to-transparent
        "
      />

      {/* ===================================================
          Label / Icon
          =================================================== */}

      <span
        className="
          relative
          z-10
          flex
          items-center
          justify-center
          text-[1.05rem]
          font-medium
          transition-colors
          duration-200
          group-hover:scale-[1.03]
          group-active:scale-95
          sm:text-lg
        "
      >
        {isDelete ? (
          <Delete
            size={20}
            strokeWidth={1.8}
            className="
              calc-delete-icon
              transition-all
              duration-200
            "
          />
        ) : (
          label
        )}
      </span>
    </button>
  );
}

export default Key;