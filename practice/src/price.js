// Rental prices in CHF per started hour.
export const RATES = { city: 4, ebike: 7, cargo: 9 };

// Members get 20 % off the rental (not off the helmet).
export const MEMBER_DISCOUNT = 0.2;

export const HELMET = 2;

/**
 * Price of one rental in CHF.
 * @param {{ minutes: number, type: keyof RATES, member?: boolean, helmet?: boolean }} rental
 */
export function price({ minutes, type, member = false, helmet = false }) {
  if (!(type in RATES)) throw new Error(`Unknown bike type: ${type}`);
  if (!Number.isFinite(minutes) || minutes <= 0) throw new Error('minutes must be a positive number');

  const hours = Math.ceil(minutes / 60);
  let total = hours * RATES[type];
  if (member) total = total * (1 - MEMBER_DISCOUNT);
  if (helmet) total += HELMET;
  return total;
}
