import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import { colors, font, motif, radius, space } from "../theme";

export function Screen({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title} accessibilityRole="header">
        {motif.shamrock} {title}
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

export function Button({
  label,
  onPress,
  kind = "gold",
  testID,
}: {
  label: string;
  onPress: () => void;
  kind?: "gold" | "ghost" | "danger";
  testID?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [styles.button, styles[`button_${kind}`], pressed && styles.pressed]}
    >
      <Text style={[styles.buttonText, kind === "gold" ? styles.buttonTextDark : null]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, ...props }: { label: string } & TextInputProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        style={[styles.input, props.multiline ? styles.multiline : null]}
        {...props}
      />
    </View>
  );
}

export function ErrorText({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <Text style={styles.error} accessibilityRole="alert">
      {message}
    </Text>
  );
}

export function Empty({ text }: { text: string }) {
  return <Text style={styles.empty}>{text}</Text>;
}

export function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <Text style={styles.stars} accessibilityLabel={`${value} out of 5`}>
      {motif.star.repeat(full)}
      {motif.starEmpty.repeat(5 - full)}
    </Text>
  );
}

/** A small pile of gold coins: the hoard motif. */
export function CoinHoard({ count = 5 }: { count?: number }) {
  return (
    <View style={styles.hoard} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: count }, (_, i) => (
        <View key={i} style={[styles.coin, { marginTop: i % 2 ? 6 : 0 }]} />
      ))}
    </View>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, padding: space.lg, gap: space.md },
  title: { color: colors.gold, fontSize: font.title, fontWeight: font.weightBold, letterSpacing: 0.5 },
  subtitle: { color: colors.textMuted, fontSize: font.small, fontStyle: "italic" },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: space.md,
    gap: space.sm,
  },
  button: {
    paddingVertical: space.sm + 2,
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    alignItems: "center",
    borderWidth: 1,
  },
  button_gold: { backgroundColor: colors.gold, borderColor: colors.goldBright },
  button_ghost: { backgroundColor: "transparent", borderColor: colors.shamrockDim },
  button_danger: { backgroundColor: "transparent", borderColor: colors.danger },
  pressed: { opacity: 0.7 },
  buttonText: { color: colors.text, fontWeight: font.weightBold, fontSize: font.body },
  buttonTextDark: { color: colors.bg },
  field: { gap: space.xs },
  label: { color: colors.shamrock, fontSize: font.small, fontWeight: font.weightBold, textTransform: "uppercase" },
  input: {
    backgroundColor: colors.surfaceRaised,
    color: colors.text,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    fontSize: font.body,
  },
  multiline: { minHeight: 70, textAlignVertical: "top" },
  error: { color: colors.danger, fontSize: font.small },
  empty: { color: colors.textMuted, fontStyle: "italic", textAlign: "center", paddingVertical: space.xl },
  stars: { color: colors.goldBright, fontSize: font.body, letterSpacing: 2 },
  hoard: { flexDirection: "row", gap: 2, alignItems: "flex-start" },
  coin: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.gold,
    borderWidth: 2,
    borderColor: colors.goldDeep,
  },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.sm },
  text: { color: colors.text, fontSize: font.body },
  muted: { color: colors.textMuted, fontSize: font.small },
  heading: { color: colors.goldBright, fontSize: font.heading, fontWeight: font.weightBold },
});
