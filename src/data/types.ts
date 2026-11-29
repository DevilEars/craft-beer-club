export interface Brew {
  id: number;
  name: string;
  style: string;
  abv: number;
  brewDate: string; // YYYY-MM-DD
  notes: string;
}

export interface Member {
  id: number;
  name: string;
}

export interface Tasting {
  id: number;
  brewId: number;
  memberId: number;
  rating: number; // 1-5
  notes: string;
}

export type BrewInput = Omit<Brew, "id">;
export type MemberInput = Omit<Member, "id">;
export type TastingInput = Omit<Tasting, "id">;

/** Storage contract. Implemented by SQLite on device and a local fallback on web. */
export interface ClubStore {
  listBrews(): Promise<Brew[]>;
  getBrew(id: number): Promise<Brew | null>;
  addBrew(input: BrewInput): Promise<Brew>;
  updateBrew(id: number, input: BrewInput): Promise<Brew>;

  listMembers(): Promise<Member[]>;
  addMember(input: MemberInput): Promise<Member>;
  removeMember(id: number): Promise<void>;

  listTastings(brewId: number): Promise<Tasting[]>;
  addTasting(input: TastingInput): Promise<Tasting>;

  getAgeConfirmed(): Promise<boolean>;
  setAgeConfirmed(value: boolean): Promise<void>;
}
