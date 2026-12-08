// Prediction: Solana's Lowest Price in the Next 24 Hours — entry for
// make.fun, as @mr-money. The program's output is one short line: a single
// predicted lowest SOL price in USD for the next 24 hours, followed by a
// few words on why.
//
// Basis, 8 Dec 2026: SOL ~$59.8, down ~5% on the day and ~17% in 7 days,
// trading below all three daily moving averages, with recent daily lows
// of $58.58 (Dec 8), $58.94 (Dec 7), $56.49 (Dec 6) and $53.02 (Dec 5).
// The call is specific and bold: a further leg down that breaks the
// Dec 6 low and retests the Dec 5 low, without reaching it. The number
// is kept as a plain value so the line can be checked: it must sit
// below the Dec 6 low ($56.49) and above the Dec 5 low ($53.02).
const LOWEST_USD = 55.87;
const PREVIOUS_LOW_USD = 53.02;
if (!(LOWEST_USD < 56.49 && LOWEST_USD > PREVIOUS_LOW_USD)) {
  throw new Error("prediction out of range");
}
process.stdout.write(
  `$${LOWEST_USD.toFixed(2)} — SOL downtrend below all daily MAs, -17% in 7 days, retests the $${PREVIOUS_LOW_USD.toFixed(2)} low from Dec 5\n`,
);
