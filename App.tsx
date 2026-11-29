import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { ClubApp } from "./src/ClubApp";
import { openStore } from "./src/data/openStore";
import type { ClubStore } from "./src/data/types";
import { colors } from "./src/theme";

export default function App() {
  const [store, setStore] = useState<ClubStore | null>(null);
  useEffect(() => {
    void openStore().then(setStore);
  }, []);
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="light" />
      {store ? <ClubApp store={store} /> : <ActivityIndicator color={colors.gold} style={{ marginTop: 80 }} />}
    </View>
  );
}
