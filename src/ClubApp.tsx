import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { StoreContext } from "./data/StoreContext";
import type { ClubStore } from "./data/types";
import { AgeGate } from "./screens/AgeGate";
import { BrewDetailScreen } from "./screens/BrewDetailScreen";
import { BrewsScreen } from "./screens/BrewsScreen";
import { RosterScreen } from "./screens/RosterScreen";
import { colors, copy, font, motif, space } from "./theme";

type Route = { name: "brews" } | { name: "brew"; id: number } | { name: "roster" };

/** Root UI. Takes the store as a prop so tests can pass an in-memory one. */
export function ClubApp({ store }: { store: ClubStore }) {
  const [ageOk, setAgeOk] = useState<boolean | null>(null);
  const [route, setRoute] = useState<Route>({ name: "brews" });

  useEffect(() => {
    void store.getAgeConfirmed().then(setAgeOk);
  }, [store]);

  const confirmAge = async () => {
    await store.setAgeConfirmed(true);
    setAgeOk(true);
  };

  return (
    <StoreContext.Provider value={store}>
      <View style={s.root}>
        <View style={s.header}>
          <Text style={s.brand}>
            {motif.shamrock} {copy.appName}
          </Text>
        </View>
        {ageOk === null ? null : !ageOk ? (
          <AgeGate onConfirm={() => void confirmAge()} />
        ) : (
          <>
            <View style={s.body}>
              {route.name === "brews" && <BrewsScreen onOpenBrew={(id) => setRoute({ name: "brew", id })} />}
              {route.name === "brew" && <BrewDetailScreen brewId={route.id} onBack={() => setRoute({ name: "brews" })} />}
              {route.name === "roster" && <RosterScreen />}
            </View>
            <View style={s.tabs} accessibilityRole="tablist">
              <Tab label="Brews" active={route.name !== "roster"} onPress={() => setRoute({ name: "brews" })} />
              <Tab label="Roster" active={route.name === "roster"} onPress={() => setRoute({ name: "roster" })} />
            </View>
          </>
        )}
      </View>
    </StoreContext.Provider>
  );
}

function Tab({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={onPress} style={s.tab}>
      <Text style={[s.tabText, active && s.tabActive]}>{label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingTop: space.xl,
    paddingBottom: space.sm,
    paddingHorizontal: space.lg,
    borderBottomColor: colors.goldDeep,
    borderBottomWidth: 1,
  },
  brand: { color: colors.shamrock, fontSize: font.body, fontWeight: font.weightBold, letterSpacing: 1 },
  body: { flex: 1 },
  tabs: { flexDirection: "row", borderTopColor: colors.goldDeep, borderTopWidth: 1, backgroundColor: colors.surface },
  tab: { flex: 1, alignItems: "center", paddingVertical: space.md },
  tabText: { color: colors.textMuted, fontSize: font.body, fontWeight: font.weightBold },
  tabActive: { color: colors.gold },
});
