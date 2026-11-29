import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { copy, colors, motif, space } from "../theme";
import { Button, CoinHoard, styles as ui } from "../components/ui";

export function AgeGate({ onConfirm }: { onConfirm: () => void }) {
  const [declined, setDeclined] = useState(false);
  return (
    <View style={s.wrap} accessibilityRole="alert">
      <Text style={s.glyph}>{motif.shamrock}</Text>
      <Text style={ui.title}>{copy.ageTitle}</Text>
      <Text style={[ui.text, s.body]}>{declined ? copy.ageDeclined : copy.ageBody}</Text>
      <CoinHoard count={7} />
      {!declined ? (
        <View style={s.buttons}>
          <Button label={copy.ageConfirm} onPress={onConfirm} />
          <Button label={copy.ageDecline} kind="ghost" onPress={() => setDeclined(true)} />
        </View>
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: colors.overlay,
    alignItems: "center",
    justifyContent: "center",
    padding: space.xxl,
    gap: space.lg,
  },
  glyph: { fontSize: 64, color: colors.shamrock },
  body: { textAlign: "center", maxWidth: 420, lineHeight: 22 },
  buttons: { gap: space.md, width: "100%", maxWidth: 320 },
});
