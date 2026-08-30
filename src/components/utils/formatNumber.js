export function formatNumber(value) {
  if (value === null || value === undefined) {
    return "0";
  }

  if (
    value === "Error" ||
    value === "Cannot divide by zero"
  ) {
    return value;
  }

  if (typeof value === "bigint") {
    return formatBigInt(value);
  }

  const raw = String(value).trim();

  if (!raw) {
    return "0";
  }

  if (raw === "-") {
    return "-";
  }

  /*
   * Keep an incomplete decimal visible.
   *
   * Examples:
   * 12.  -> 12.
   * 0.   -> 0.
   * -12. -> -12.
   */
  if (/^-?\d+\.$/.test(raw)) {
    return raw;
  }

  /*
   * Keep scientific notation clean.
   */
  if (/^-?\d+(\.\d+)?e[+-]?\d+$/i.test(raw)) {
    const numericValue = Number(raw);

    if (!Number.isFinite(numericValue)) {
      return raw;
    }

    return numericValue
      .toExponential(8)
      .replace(/\.?0+(?=e)/, "");
  }

  /*
   * Integer values.
   */
  if (/^-?\d+$/.test(raw)) {
    return formatIntegerString(raw);
  }

  /*
   * Decimal values.
   */
  const number = Number(raw);

  if (!Number.isFinite(number)) {
    return scientificFromString(raw);
  }

  if (Object.is(number, -0)) {
    return "0";
  }

  /*
   * Keep ordinary numbers clean and avoid long
   * floating-point tails.
   */
  if (Math.abs(number) >= 1e15) {
    return number
      .toExponential(8)
      .replace(/\.?0+(?=e)/, "");
  }

  return Number.parseFloat(
    number.toFixed(12)
  ).toString();
}


/*
 * Smart display for integer strings.
 */
function formatIntegerString(value) {
  const negative = value.startsWith("-");
  const digits = negative ? value.slice(1) : value;

  const normalized = digits.replace(/^0+(?=\d)/, "");

  if (normalized.length <= 15) {
    return negative
      ? `-${normalized}`
      : normalized;
  }

  const mantissa = [
    normalized[0],
    normalized.slice(1, 13),
  ]
    .join(".")
    .replace(/\.?0+$/, "");

  const exponent = normalized.length - 1;

  return `${negative ? "-" : ""}${mantissa}e+${exponent}`;
}


/*
 * BigInt formatter.
 */
function formatBigInt(value) {
  return formatIntegerString(value.toString());
}


/*
 * Emergency scientific conversion for extremely
 * large decimal strings.
 */
function scientificFromString(value) {
  const negative = value.startsWith("-");
  const unsigned = negative
    ? value.slice(1)
    : value;

  const [integerPart, decimalPart = ""] =
    unsigned.split(".");

  const combined = `${integerPart}${decimalPart}`
    .replace(/^0+/, "");

  if (!combined) {
    return "0";
  }

  const firstNonZeroIndex = unsigned.search(
    /[1-9]/
  );

  if (firstNonZeroIndex === -1) {
    return "0";
  }

  const significant = combined.slice(0, 13);

  const mantissa =
    `${significant[0]}.${significant.slice(1)}`
      .replace(/\.?0+$/, "");

  const exponent =
    integerPart.length -
    firstNonZeroIndex -
    1;

  return `${negative ? "-" : ""}${mantissa}e+${exponent}`;
}