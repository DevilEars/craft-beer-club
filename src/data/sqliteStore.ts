import * as SQLite from "expo-sqlite";
import type { Brew, ClubStore, Member, Tasting } from "./types";

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS brews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  style TEXT NOT NULL DEFAULT '',
  abv REAL NOT NULL,
  brew_date TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS tastings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  brew_id INTEGER NOT NULL REFERENCES brews(id) ON DELETE CASCADE,
  member_id INTEGER NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  notes TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL
);
`;

type BrewRow = { id: number; name: string; style: string; abv: number; brew_date: string; notes: string };
type TastingRow = { id: number; brew_id: number; member_id: number; rating: number; notes: string };

const toBrew = (r: BrewRow): Brew => ({
  id: r.id,
  name: r.name,
  style: r.style,
  abv: r.abv,
  brewDate: r.brew_date,
  notes: r.notes,
});
const toTasting = (r: TastingRow): Tasting => ({
  id: r.id,
  brewId: r.brew_id,
  memberId: r.member_id,
  rating: r.rating,
  notes: r.notes,
});

/** On-device store backed by expo-sqlite. */
export async function createSqliteStore(name = "club.db"): Promise<ClubStore> {
  const db = await SQLite.openDatabaseAsync(name);
  await db.execAsync(SCHEMA);

  const getBrew = async (id: number) => {
    const row = await db.getFirstAsync<BrewRow>("SELECT * FROM brews WHERE id = ?", id);
    return row ? toBrew(row) : null;
  };

  return {
    async listBrews() {
      const rows = await db.getAllAsync<BrewRow>("SELECT * FROM brews ORDER BY brew_date DESC, id DESC");
      return rows.map(toBrew);
    },
    getBrew,
    async addBrew(b) {
      const r = await db.runAsync(
        "INSERT INTO brews (name, style, abv, brew_date, notes) VALUES (?, ?, ?, ?, ?)",
        b.name, b.style, b.abv, b.brewDate, b.notes,
      );
      return { id: r.lastInsertRowId, ...b };
    },
    async updateBrew(id, b) {
      await db.runAsync(
        "UPDATE brews SET name = ?, style = ?, abv = ?, brew_date = ?, notes = ? WHERE id = ?",
        b.name, b.style, b.abv, b.brewDate, b.notes, id,
      );
      return { id, ...b };
    },
    async listMembers() {
      return db.getAllAsync<Member>("SELECT id, name FROM members ORDER BY name COLLATE NOCASE");
    },
    async addMember(m) {
      const r = await db.runAsync("INSERT INTO members (name) VALUES (?)", m.name);
      return { id: r.lastInsertRowId, ...m };
    },
    async removeMember(id) {
      await db.runAsync("DELETE FROM members WHERE id = ?", id);
    },
    async listTastings(brewId) {
      const rows = await db.getAllAsync<TastingRow>(
        "SELECT * FROM tastings WHERE brew_id = ? ORDER BY id DESC",
        brewId,
      );
      return rows.map(toTasting);
    },
    async addTasting(t) {
      const r = await db.runAsync(
        "INSERT INTO tastings (brew_id, member_id, rating, notes) VALUES (?, ?, ?, ?)",
        t.brewId, t.memberId, t.rating, t.notes,
      );
      return { id: r.lastInsertRowId, ...t };
    },
    async getAgeConfirmed() {
      const row = await db.getFirstAsync<{ value: string }>("SELECT value FROM settings WHERE key = 'age_confirmed'");
      return row?.value === "1";
    },
    async setAgeConfirmed(value) {
      await db.runAsync(
        "INSERT INTO settings (key, value) VALUES ('age_confirmed', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        value ? "1" : "0",
      );
    },
  };
}
