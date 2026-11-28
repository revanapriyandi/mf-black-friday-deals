// Money, percent, and the check clock. Plain functions so a price on a card
// is the same number the discount was computed from.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function money(amount) {
  const cents = Math.round(amount * 100);
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100);
  const rest = abs % 100;
  const grouped = String(dollars).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (rest === 0) return `${sign}$${grouped}`;
  return `${sign}$${grouped}.${String(rest).padStart(2, "0")}`;
}

export function percentOff(price, was) {
  if (was <= 0) return 0;
  return Math.round(((was - price) / was) * 100);
}

export function dollarsOff(price, was) {
  return Math.round((was - price) * 100) / 100;
}

export function whenLabel(iso) {
  const [date, time] = iso.split("T");
  const [year, month, day] = date.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}, ${time.slice(0, 5)} UTC`;
}
