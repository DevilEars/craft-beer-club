import type { BrewInput, MemberInput, TastingInput } from "./types";

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidDate(value: string): boolean {
  if (!DATE_RE.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

export function parseBrew(raw: {
  name: string;
  style: string;
  abv: string;
  brewDate: string;
  notes: string;
}): Result<BrewInput> {
  const name = raw.name.trim();
  if (!name) return { ok: false, error: "Every brew needs a name." };
  const abv = Number(raw.abv.trim().replace(",", "."));
  if (raw.abv.trim() === "" || !Number.isFinite(abv) || abv < 0 || abv > 70) {
    return { ok: false, error: "ABV must be a number between 0 and 70." };
  }
  const brewDate = raw.brewDate.trim();
  if (!isValidDate(brewDate)) return { ok: false, error: "Brew date must look like 2027-03-17." };
  return {
    ok: true,
    value: { name, style: raw.style.trim(), abv: Math.round(abv * 10) / 10, brewDate, notes: raw.notes.trim() },
  };
}

export function parseMember(raw: { name: string }): Result<MemberInput> {
  const name = raw.name.trim();
  if (!name) return { ok: false, error: "A member needs a name." };
  return { ok: true, value: { name } };
}

export function parseTasting(raw: {
  brewId: number;
  memberId: number | null;
  rating: number;
  notes: string;
}): Result<TastingInput> {
  if (raw.memberId == null) return { ok: false, error: "Pick a taster from the roster." };
  if (!Number.isInteger(raw.rating) || raw.rating < 1 || raw.rating > 5) {
    return { ok: false, error: "Rating must be 1 to 5." };
  }
  return { ok: true, value: { brewId: raw.brewId, memberId: raw.memberId, rating: raw.rating, notes: raw.notes.trim() } };
}

export function averageRating(ratings: number[]): number | null {
  if (ratings.length === 0) return null;
  return Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 10) / 10;
}
