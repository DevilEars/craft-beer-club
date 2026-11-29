import { useCallback, useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useStore } from "../data/StoreContext";
import type { Member } from "../data/types";
import { parseMember } from "../data/validate";
import { copy, motif } from "../theme";
import { Button, Card, Empty, ErrorText, Field, Screen, styles } from "../components/ui";

export function RosterScreen() {
  const store = useStore();
  const [members, setMembers] = useState<Member[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => store.listMembers().then(setMembers), [store]);
  useEffect(() => {
    void reload();
  }, [reload]);

  const add = async () => {
    const parsed = parseMember({ name });
    if (!parsed.ok) return setError(parsed.error);
    await store.addMember(parsed.value);
    setName("");
    setError(null);
    await reload();
  };

  return (
    <Screen title={copy.rosterTitle} subtitle={copy.localOnly}>
      <Card>
        <Field label="Member name" value={name} onChangeText={setName} placeholder="Siobhan of the Third Barrel" />
        <ErrorText message={error} />
        <Button label="Sign the ledger" onPress={() => void add()} />
      </Card>
      <FlatList
        data={members}
        keyExtractor={(m) => String(m.id)}
        contentContainerStyle={{ gap: 10 }}
        ListEmptyComponent={<Empty text={copy.rosterEmpty} />}
        renderItem={({ item }) => (
          <Card>
            <View style={styles.row}>
              <Text style={styles.text}>
                {motif.shamrock} {item.name}
              </Text>
              <Button
                label="Remove"
                kind="danger"
                onPress={() => void store.removeMember(item.id).then(reload)}
              />
            </View>
          </Card>
        )}
      />
    </Screen>
  );
}
