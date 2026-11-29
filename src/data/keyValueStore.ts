import type { Brew, BrewInput, ClubStore, Member, MemberInput, Tasting, TastingInput } from "./types";

/** Minimal synchronous key-value backend (localStorage on web, a Map in tests). */
export interface KeyValue {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

interface Snapshot {
  nextId: number;
  brews: Brew[];
  members: Member[];
  tastings: Tasting[];
  ageConfirmed: boolean;
}

const KEY = "hoard-and-hops-club/v1";

function empty(): Snapshot {
  return { nextId: 1, brews: [], members: [], tastings: [], ageConfirmed: false };
}

export function memoryKeyValue(): KeyValue {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => void map.set(k, v),
  };
}

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);

/** Web fallback store: same contract as the SQLite store, persisted as one JSON document. */
export function createKeyValueStore(kv: KeyValue): ClubStore {
  const load = (): Snapshot => {
    const raw = kv.getItem(KEY);
    if (!raw) return empty();
    try {
      return { ...empty(), ...(JSON.parse(raw) as Partial<Snapshot>) };
    } catch {
      return empty();
    }
  };
  const save = (s: Snapshot) => kv.setItem(KEY, JSON.stringify(s));

  return {
    async listBrews() {
      return [...load().brews].sort((a, b) => b.brewDate.localeCompare(a.brewDate) || b.id - a.id);
    },
    async getBrew(id) {
      return load().brews.find((b) => b.id === id) ?? null;
    },
    async addBrew(input: BrewInput) {
      const s = load();
      const brew = { id: s.nextId++, ...input };
      s.brews.push(brew);
      save(s);
      return brew;
    },
    async updateBrew(id, input) {
      const s = load();
      const i = s.brews.findIndex((b) => b.id === id);
      if (i < 0) throw new Error(`Brew ${id} not found`);
      s.brews[i] = { id, ...input };
      save(s);
      return s.brews[i];
    },
    async listMembers() {
      return [...load().members].sort(byName);
    },
    async addMember(input: MemberInput) {
      const s = load();
      const m = { id: s.nextId++, ...input };
      s.members.push(m);
      save(s);
      return m;
    },
    async removeMember(id) {
      const s = load();
      s.members = s.members.filter((m) => m.id !== id);
      s.tastings = s.tastings.filter((t) => t.memberId !== id);
      save(s);
    },
    async listTastings(brewId) {
      return load()
        .tastings.filter((t) => t.brewId === brewId)
        .sort((a, b) => b.id - a.id);
    },
    async addTasting(input: TastingInput) {
      const s = load();
      const t = { id: s.nextId++, ...input };
      s.tastings.push(t);
      save(s);
      return t;
    },
    async getAgeConfirmed() {
      return load().ageConfirmed;
    },
    async setAgeConfirmed(value) {
      const s = load();
      s.ageConfirmed = value;
      save(s);
    },
  };
}
