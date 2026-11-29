import { createContext, useContext } from "react";
import type { ClubStore } from "./types";

export const StoreContext = createContext<ClubStore | null>(null);

export function useStore(): ClubStore {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreContext.Provider");
  return store;
}
