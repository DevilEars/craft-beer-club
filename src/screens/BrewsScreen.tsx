import { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { useStore } from "../data/StoreContext";
import type { Brew } from "../data/types";
import { parseBrew } from "../data/validate";
import { copy } from "../theme";
import { Button, Card, CoinHoard, Empty, ErrorText, Field, Screen, styles } from "../components/ui";

const blank = { name: "", style: "", abv: "", brewDate: "", notes: "" };

export function BrewsScreen({ onOpenBrew }: { onOpenBrew: (id: number) => void }) {
  const store = useStore();
  const [brews, setBrews] = useState<Brew[]>([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => store.listBrews().then(setBrews), [store]);
  useEffect(() => {
    void reload();
  }, [reload]);

  const startAdd = () => {
    setForm({ ...blank, brewDate: new Date().toISOString().slice(0, 10) });
    setEditingId(null);
    setError(null);
    setFormOpen(true);
  };
  const startEdit = (b: Brew) => {
    setForm({ name: b.name, style: b.style, abv: String(b.abv), brewDate: b.brewDate, notes: b.notes });
    setEditingId(b.id);
    setError(null);
    setFormOpen(true);
  };
  const save = async () => {
    const parsed = parseBrew(form);
    if (!parsed.ok) return setError(parsed.error);
    if (editingId == null) await store.addBrew(parsed.value);
    else await store.updateBrew(editingId, parsed.value);
    setFormOpen(false);
    await reload();
  };
  const set = (key: keyof typeof blank) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  return (
    <Screen title={copy.brewsTitle} subtitle={copy.tagline}>
      {formOpen ? (
        <Card>
          <Text style={styles.heading}>{editingId == null ? "Log a new brew" : "Amend the ledger"}</Text>
          <Field label="Name" value={form.name} onChangeText={set("name")} placeholder="Bog Lantern Stout" />
          <Field label="Style" value={form.style} onChangeText={set("style")} placeholder="Irish dry stout" />
          <Field label="ABV %" value={form.abv} onChangeText={set("abv")} placeholder="4.2" keyboardType="decimal-pad" />
          <Field label="Brew date" value={form.brewDate} onChangeText={set("brewDate")} placeholder="YYYY-MM-DD" />
          <Field label="Notes" value={form.notes} onChangeText={set("notes")} multiline placeholder="Mash, hops, omens..." />
          <ErrorText message={error} />
          <View style={styles.row}>
            <Button label="Cancel" kind="ghost" onPress={() => setFormOpen(false)} />
            <Button label="Save brew" onPress={() => void save()} />
          </View>
        </Card>
      ) : (
        <Button label="+ Log a brew" onPress={startAdd} />
      )}
      <FlatList
        data={brews}
        keyExtractor={(b) => String(b.id)}
        contentContainerStyle={{ gap: 10 }}
        ListEmptyComponent={<Empty text={copy.brewsEmpty} />}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" accessibilityLabel={`Open ${item.name}`} onPress={() => onOpenBrew(item.id)}>
            <Card>
              <View style={styles.row}>
                <Text style={styles.heading}>{item.name}</Text>
                <CoinHoard count={Math.max(1, Math.min(6, Math.round(item.abv)))} />
              </View>
              <Text style={styles.muted}>
                {item.style || "Unknown style"} · {item.abv}% ABV · brewed {item.brewDate}
              </Text>
              {item.notes ? <Text style={styles.text}>{item.notes}</Text> : null}
              <View style={styles.row}>
                <Button label="Edit" kind="ghost" onPress={() => startEdit(item)} />
              </View>
            </Card>
          </Pressable>
        )}
      />
    </Screen>
  );
}
