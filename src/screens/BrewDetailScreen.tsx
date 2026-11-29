import { useCallback, useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useStore } from "../data/StoreContext";
import type { Brew, Member, Tasting } from "../data/types";
import { averageRating, parseTasting } from "../data/validate";
import { copy, motif } from "../theme";
import { Button, Card, Empty, ErrorText, Field, Screen, Stars, styles } from "../components/ui";

export function BrewDetailScreen({ brewId, onBack }: { brewId: number; onBack: () => void }) {
  const store = useStore();
  const [brew, setBrew] = useState<Brew | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [tastings, setTastings] = useState<Tasting[]>([]);
  const [memberId, setMemberId] = useState<number | null>(null);
  const [rating, setRating] = useState(3);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    const [b, m, t] = await Promise.all([store.getBrew(brewId), store.listMembers(), store.listTastings(brewId)]);
    setBrew(b);
    setMembers(m);
    setTastings(t);
  }, [store, brewId]);
  useEffect(() => {
    void reload();
  }, [reload]);

  const add = async () => {
    const parsed = parseTasting({ brewId, memberId, rating, notes });
    if (!parsed.ok) return setError(parsed.error);
    await store.addTasting(parsed.value);
    setNotes("");
    setError(null);
    await reload();
  };

  const nameOf = (id: number) => members.find((m) => m.id === id)?.name ?? "A vanished member";
  const avg = averageRating(tastings.map((t) => t.rating));

  if (!brew) {
    return (
      <Screen title="Lost in the fog">
        <Button label="Back to the cellar" kind="ghost" onPress={onBack} />
      </Screen>
    );
  }

  return (
    <ScrollView>
      <Screen title={brew.name} subtitle={`${brew.style || "Unknown style"} · ${brew.abv}% ABV · brewed ${brew.brewDate}`}>
        <Button label="Back to the cellar" kind="ghost" onPress={onBack} />
        {brew.notes ? (
          <Card>
            <Text style={styles.text}>{brew.notes}</Text>
          </Card>
        ) : null}
        <Card>
          <Text style={styles.heading}>Pour a tasting</Text>
          <Text style={styles.label}>Taster</Text>
          {members.length === 0 ? (
            <Text style={styles.muted}>The roster is empty. Add members on the Roster screen first.</Text>
          ) : (
            <View style={[styles.row, { flexWrap: "wrap", justifyContent: "flex-start" }]}>
              {members.map((m) => (
                <Button
                  key={m.id}
                  label={m.id === memberId ? `${motif.shamrock} ${m.name}` : m.name}
                  kind={m.id === memberId ? "gold" : "ghost"}
                  onPress={() => setMemberId(m.id)}
                />
              ))}
            </View>
          )}
          <Text style={styles.label}>Rating</Text>
          <View style={[styles.row, { justifyContent: "flex-start" }]}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Button
                key={n}
                label={n <= rating ? motif.star : motif.starEmpty}
                kind={n <= rating ? "gold" : "ghost"}
                testID={`rating-${n}`}
                onPress={() => setRating(n)}
              />
            ))}
          </View>
          <Field label="Tasting notes" value={notes} onChangeText={setNotes} multiline placeholder="Roast, smoke, a faint jingle of coins..." />
          <ErrorText message={error} />
          <Button label="Record tasting" onPress={() => void add()} />
        </Card>
        <Text style={styles.heading}>
          {copy.tastingsTitle} {avg != null ? `(avg ${avg})` : ""}
        </Text>
        {tastings.length === 0 ? (
          <Empty text={copy.tastingsEmpty} />
        ) : (
          tastings.map((t) => (
            <Card key={t.id}>
              <View style={styles.row}>
                <Text style={styles.text}>{nameOf(t.memberId)}</Text>
                <Stars value={t.rating} />
              </View>
              {t.notes ? <Text style={styles.muted}>{t.notes}</Text> : null}
            </Card>
          ))
        )}
      </Screen>
    </ScrollView>
  );
}
