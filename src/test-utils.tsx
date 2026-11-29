import { render } from "@testing-library/react";
import { ClubApp } from "./ClubApp";
import { createKeyValueStore, memoryKeyValue } from "./data/keyValueStore";

export async function makeStore({ ageConfirmed = true } = {}) {
  const store = createKeyValueStore(memoryKeyValue());
  await store.setAgeConfirmed(ageConfirmed);
  return store;
}

export function renderApp(store: Awaited<ReturnType<typeof makeStore>>) {
  return render(<ClubApp store={store} />);
}
