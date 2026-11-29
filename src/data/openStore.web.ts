// Web fallback: expo-sqlite on web needs cross-origin isolation headers that a
// plain static host does not send, so the browser build keeps the same data in
// localStorage. Still local to this device only.
import { createKeyValueStore, memoryKeyValue } from "./keyValueStore";
import type { ClubStore } from "./types";

export async function openStore(): Promise<ClubStore> {
  const kv = typeof localStorage !== "undefined" ? localStorage : memoryKeyValue();
  return createKeyValueStore(kv);
}
