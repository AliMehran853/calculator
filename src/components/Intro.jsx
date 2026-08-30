function Intro() {
  const title = "Calculator";
  const characters = [...title];

  return (
    <section
      id="intro"
      className="
        intro-background
        fixed
        inset-0
        z-50
        flex
        min-h-screen
        items-center
        justify-center
        overflow-hidden
        px-5
        sm:px-8
      "
      aria-label="Calculator introduction"
    >
      {/* =====================================================
          Main ambient glow
          ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[18rem]
          w-[18rem]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-emerald-500/[0.045]
          blur-[100px]
          sm:h-[26rem]
          sm:w-[26rem]
          sm:blur-[130px]
        "
      />

      {/* =====================================================
          Secondary glow
          ===================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-[42%]
          h-[8rem]
          w-[18rem]
          -translate-x-1/2
          rounded-full
          bg-emerald-400/[0.025]
          blur-[80px]
        "
      />

      {/* =====================================================
          Content
          ===================================================== */}

      <div
        className="
          relative
          flex
          w-full
          max-w-[1100px]
          flex-col
          items-center
          text-center
        "
      >
        {/* Accent line */}

        <div
          data-intro-line
          className="
            mb-6
            h-px
            w-0
            bg-linear-to-r
            from-transparent
            via-emerald-300/70
            to-transparent
            sm:mb-8
          "
        />

        {/* ===================================================
            Main title
            =================================================== */}

        <h1
          data-intro-title
          className="
            intro-title
            max-w-full
            select-none
            overflow-visible
            whitespace-nowrap
            text-[clamp(1.9rem,10.5vw,7.5rem)]
            leading-none
            text-white-soft
            sm:text-[clamp(2.7rem,8vw,7.5rem)]
          "
          style={{
            perspective: "1000px",
          }}
        >
          {characters.map((char, index) => (
            <span
              key={`${char}-${index}`}
              data-intro-char
              className="
                inline-block
                will-change-transform
              "
            >
              {char}
            </span>
          ))}
        </h1>

        {/* ===================================================
            Subtitle
            =================================================== */}

        <p
          data-intro-subtitle
          className="
            intro-subtitle
            mt-5
            max-w-full
            px-2
            text-[8px]
            font-medium
            uppercase
            tracking-[0.26em]
            text-emerald-300/65
            sm:mt-6
            sm:text-[10px]
            sm:tracking-[0.36em]
            md:text-[11px]
            md:tracking-[0.42em]
          "
        >
          Precision in Motion
        </p>

        {/* ===================================================
            Credit
            =================================================== */}

        <div
          data-intro-credit
          className="
            intro-credit
            mt-9
            flex
            flex-col
            items-center
            gap-1.5
            sm:mt-11
          "
        >
          <span
            data-intro-credit-label
            className="
              text-[9px]
              font-medium
              uppercase
              tracking-[0.36em]
              text-white/[0.34]
              sm:text-[10px]
              sm:tracking-[0.4em]
            "
          >
            Crafted by
          </span>

          <span
            data-intro-credit-name
            className="
              font-medium
              text-[14px]
              tracking-[0.22em]
              text-emerald-200/65
              sm:text-[16px]
              sm:tracking-[0.24em]
            "
          >
            Ali Mehran
          </span>
        </div>
      </div>
    </section>
  );
}

export default Intro;