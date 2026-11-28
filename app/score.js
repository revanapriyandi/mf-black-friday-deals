// How Shelfmark ranks a tag, and the short reason printed on the card.
// Dollars saved matter, but a tiny plug at 60% off should not outrank a
// checked low on a real product. Agreement is how many stores land within $1.

import { dollarsOff, money, percentOff } from "./format.js";

export const MARKS = {
  low: "Real low",
  strong: "Strong deal",
  routine: "Routine sale",
  verify: "Check the seller",
  intro: "Intro rate",
};

const MARK_WEIGHT = { low: 18, strong: 8, routine: -4, verify: -14, intro: -6 };

export function agreement(deal, siblings) {
  return siblings.filter((other) => Math.abs(other.price - deal.price) <= 2.5).length;
}

export function scoreOf(deal, siblings) {
  const percent = percentOff(deal.price, deal.was);
  const saved = Math.min(dollarsOff(deal.price, deal.was), 800);
  const score = percent * 0.8 + saved / 5 + (MARK_WEIGHT[deal.mark] ?? 0) + agreement(deal, siblings) * 3;
  return Math.round(score * 10) / 10;
}

export function whyLine(deal, siblings) {
  const percent = percentOff(deal.price, deal.was);
  const saved = money(dollarsOff(deal.price, deal.was));
  const matched = agreement(deal, siblings);
  const where = matched > 1 ? `${matched} stores match` : "seen at one store";
  return `${MARKS[deal.mark] ?? "Checked"} · ${percent}% off, ${saved} saved · ${where}`;
}

export function compareLine(deal, siblings) {
  const others = siblings
    .filter((other) => other.id !== deal.id)
    .slice()
    .sort((a, b) => a.price - b.price || a.store.localeCompare(b.store));
  if (others.length === 0) return "";
  return others.map((other) => `${other.store} ${money(other.price)}`).join(" · ");
}
