import { Modal, View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Message } from "@/data/message";
import { useTheme } from "@/theme";

type Props = {
  message: Message | null;
  onClose: () => void;
  onCopy: (message: Message) => void;
  onEdit: (message: Message) => void;
  onDelete: (message: Message) => void;
};

type Action = {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  danger?: boolean;
  onPress: () => void;
};

export default function MessageActionSheet({
  message,
  onClose,
  onCopy,
  onEdit,
  onDelete,
}: Props) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const actions: Action[] = message
    ? [
        { key: "copy", label: "Copy text", icon: "copy-outline", onPress: () => onCopy(message) },
        { key: "edit", label: "Edit", icon: "create-outline", onPress: () => onEdit(message) },
        { key: "delete", label: "Delete", icon: "trash-outline", danger: true, onPress: () => onDelete(message) },
      ]
    : [];

  return (
    <Modal
      visible={message !== null}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        <Pressable
          style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]}
          onPress={onClose}
        />

        <View
          style={[
            styles.sheet,
            { backgroundColor: colors.sheet, paddingBottom: 16 + insets.bottom },
          ]}
        >
          <View style={[styles.handle, { backgroundColor: colors.border }]} />

          {message && (
            <Text
              style={[
                styles.preview,
                { color: colors.subtext, backgroundColor: colors.background },
              ]}
              numberOfLines={2}
            >
              {message.text}
            </Text>
          )}

          {actions.map((action) => {
            const color = action.danger ? colors.danger : colors.text;
            return (
              <Pressable
                key={action.key}
                onPress={action.onPress}
                style={({ pressed }) => [
                  styles.row,
                  pressed && { backgroundColor: colors.background },
                ]}
              >
                <Ionicons name={action.icon} size={22} color={color} />
                <Text style={[styles.label, { color }]}>{action.label}</Text>
              </Pressable>
            );
          })}

          <Pressable
            onPress={onClose}
            style={[styles.cancelButton, { backgroundColor: colors.background }]}
          >
            <Text style={[styles.cancelText, { color: colors.text }]}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: "flex-end",
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 10,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    marginBottom: 14,
  },
  preview: {
    marginHorizontal: 20,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    fontSize: 14,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  label: {
    fontSize: 16,
    marginLeft: 16,
  },
  cancelButton: {
    marginHorizontal: 20,
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  cancelText: {
    fontSize: 16,
    fontWeight: "600",
  },
});