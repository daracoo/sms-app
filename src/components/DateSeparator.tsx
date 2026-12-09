import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/theme";

type Props = {
  label: string;
};

export default function DateSeparator({ label }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.wrap}>
      <Text
        style={[
          styles.text,
          { color: colors.subtext, backgroundColor: colors.card },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    marginVertical: 12,
  },
  text: {
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: "hidden",
  },
});