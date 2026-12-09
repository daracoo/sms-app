import { Text, Pressable, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@/theme";

type Props = {
  onUnlock: () => void;
};

export default function RepliesDisabledNotice({ onUnlock }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <Pressable
      onLongPress={onUnlock}
      delayLongPress={800}
      style={[
        styles.wrap,
        { backgroundColor: colors.background, paddingBottom: 14 + insets.bottom },
      ]}
    >
      <Text style={[styles.text, { color: colors.subtext }]}>
        {"Sender can't accept replies. Contact them directly. "}
        <Text style={{ color: colors.primary }}>Learn more</Text>
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 24,
    paddingTop: 14,
  },
  text: {
    textAlign: "center",
    fontSize: 13,
  },
});