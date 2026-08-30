const isInteger = (value) =>
  typeof value === "string" &&
  /^-?\d+$/.test(value);

export function calculate(
  firstValue,
  secondValue,
  operator
) {
  /*
   * Exact integer arithmetic.
   *
   * BigInt allows us to calculate numbers much larger
   * than JavaScript's normal Number limit.
   */
  if (
    isInteger(firstValue) &&
    isInteger(secondValue)
  ) {
    try {
      const first = BigInt(firstValue);
      const second = BigInt(secondValue);

      switch (operator) {
        case "+":
          return (first + second).toString();

        case "−":
          return (first - second).toString();

        case "×":
          return (first * second).toString();

        case "÷":
          if (second === 0n) {
            return "Cannot divide by zero";
          }

          /*
           * Integer division when both values are integers.
           * Decimal division is handled below when needed.
           */
          if (first % second === 0n) {
            return (first / second).toString();
          }

          break;

        default:
          return second.toString();
      }
    } catch {
      // Fall through to Number arithmetic.
    }
  }

  /*
   * Decimal / floating-point arithmetic.
   */
  const first = Number(firstValue);
  const second = Number(secondValue);

  let result;

  switch (operator) {
    case "+":
      result = first + second;
      break;

    case "−":
      result = first - second;
      break;

    case "×":
      result = first * second;
      break;

    case "÷":
      if (second === 0) {
        return "Cannot divide by zero";
      }

      result = first / second;
      break;

    default:
      result = second;
  }

  /*
   * For very large floating-point results, preserve
   * a useful scientific representation instead of
   * returning Error.
   */
  if (result === Infinity || result === -Infinity) {
    return scientificOverflow(
      firstValue,
      secondValue,
      operator
    );
  }

  if (Number.isNaN(result)) {
    return "Error";
  }

  return result.toString();
}


/*
 * Fallback for floating-point overflow.
 *
 * This is primarily useful for multiplication/division
 * where Number would otherwise become Infinity.
 */
function scientificOverflow(
  firstValue,
  secondValue,
  operator
) {
  const first = scientificParts(firstValue);
  const second = scientificParts(secondValue);

  if (!first || !second) {
    return "Error";
  }

  let mantissa;
  let exponent;

  switch (operator) {
    case "×":
      mantissa = first.mantissa * second.mantissa;
      exponent = first.exponent + second.exponent;
      break;

    case "÷":
      if (second.mantissa === 0) {
        return "Cannot divide by zero";
      }

      mantissa = first.mantissa / second.mantissa;
      exponent = first.exponent - second.exponent;
      break;

    default:
      return "Error";
  }

  if (!Number.isFinite(mantissa)) {
    return "Error";
  }

  while (Math.abs(mantissa) >= 10) {
    mantissa /= 10;
    exponent += 1;
  }

  while (Math.abs(mantissa) < 1) {
    mantissa *= 10;
    exponent -= 1;
  }

  return `${mantissa}${exponent >= 0 ? "e+" : "e"}${exponent}`;
}


/*
 * Convert a numeric string into:
 *
 * mantissa × 10^exponent
 */
function scientificParts(value) {
  const raw = String(value).trim();

  if (!raw || raw === "-") {
    return null;
  }

  const number = Number(raw);

  if (Number.isFinite(number) && number !== 0) {
    const exponent = Math.floor(
      Math.log10(Math.abs(number))
    );

    return {
      mantissa: number / 10 ** exponent,
      exponent,
    };
  }

  /*
   * Fallback for extremely large integer strings.
   */
  const sign = raw.startsWith("-") ? -1 : 1;
  const unsigned = raw.replace(/^-/, "");

  if (!/^\d+$/.test(unsigned)) {
    return null;
  }

  const normalized = unsigned.replace(/^0+/, "");

  if (!normalized) {
    return {
      mantissa: 0,
      exponent: 0,
    };
  }

  const firstDigits = normalized.slice(0, 15);

  return {
    mantissa:
      sign * Number(`0.${firstDigits}`) * 10,
    exponent: normalized.length - 1,
  };
}