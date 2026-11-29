// iOS / Android: SQLite on the device.
import { createSqliteStore } from "./sqliteStore";
import type { ClubStore } from "./types";

export function openStore(): Promise<ClubStore> {
  return createSqliteStore();
}
