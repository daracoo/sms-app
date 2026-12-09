import { ComponentRef, useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  Text,
  Keyboard,
  Platform,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Message } from "@/data/message";
import { useTheme } from "@/theme";

type Sender = Message["sender"];

type Props = {
  onSend: (text: string, sender: Sender) => void;
  disabled?: boolean;
  editingText?: string | null;
  onCancelEdit?: () => void;
  lockedSender?: Sender;
};

export default function ComposeBar({
  onSend,
  disabled = false,
  editingText = null,
  onCancelEdit,
  lockedSender,
}: Props) {
  const { colors } = useTheme();
  const [text, setText] = useState("");
  const [sender, setSender] = useState<Sender>("me");
  const insets = useSafeAreaInsets();
  const isEditing = editingText !== null;
  const activeSender = lockedSender ?? sender;
  const canSend = !disabled && text.trim().length > 0;
  const sendColor =
    !isEditing && activeSender === "them" ? colors.sendThem : colors.primary;

  const barRef = useRef<ComponentRef<typeof View>>(null);
  const keyboardTopRef = useRef<number | null>(null);
  const [openPadding, setOpenPadding] = useState<number | null>(null);

  const paddingBottom = openPadding ?? 8 + insets.bottom;
  const paddingRef = useRef(paddingBottom);
  paddingRef.current = paddingBottom;

  const recompute = useCallback(() => {
    const keyboardTop = keyboardTopRef.current;
    if (keyboardTop === null) return;
    barRef.current?.measureInWindow((_x, y, _w, h) => {
      const contentBottom = y + h - paddingRef.current;
      setOpenPadding(Math.round(8 + Math.max(0, contentBottom - keyboardTop)));
    });
  }, []);

  useEffect(() => {
    const showEvent =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent =
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const show = Keyboard.addListener(showEvent, (e) => {
      keyboardTopRef.current = e.endCoordinates.screenY;
      recompute();
    });
    const hide = Keyboard.addListener(hideEvent, () => {
      keyboardTopRef.current = null;
      setOpenPadding(null);
    });

    return () => {
      show.remove();
      hide.remove();
    };
  }, [recompute]);

  useEffect(() => {
    if (editingText !== null) setText(editingText);
  }, [editingText]);

  const handleSend = () => {
    if (!canSend) return;
    onSend(text.trim(), activeSender);
    setText("");
  };

  const handleCancel = () => {
    setText("");
    onCancelEdit?.();
  };

  return (
    <View
      ref={barRef}
      onLayout={recompute}
      style={[
        styles.container,
        { backgroundColor: colors.background, paddingBottom },
      ]}
    >
      {isEditing ? (
        <View style={styles.banner}>
          <Text style={[styles.bannerLabel, { color: colors.subtext }]}>
            Editing message
          </Text>
          <Pressable onPress={handleCancel} hitSlop={8}>
            <Text style={[styles.cancel, { color: colors.primary }]}>
              Cancel
            </Text>
          </Pressable>
        </View>
      ) : lockedSender ? null : (
        <View style={styles.senderRow}>
          <Text style={[styles.senderLabel, { color: colors.subtext }]}>
            Send as:
          </Text>
          {(["me", "them"] as Sender[]).map((s) => {
            const active = sender === s;
            const bg = active
              ? s === "me"
                ? colors.primary
                : colors.sendThem
              : colors.card;
            return (
              <Pressable
                key={s}
                style={[styles.chip, { backgroundColor: bg }]}
                onPress={() => setSender(s)}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? "#FFFFFF" : colors.subtext },
                    active && styles.chipTextActive,
                  ]}
                >
                  {s === "me" ? "Me" : "Them"}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <View style={styles.row}>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: colors.card, color: colors.inputText },
          ]}
          value={text}
          onChangeText={setText}
          placeholder={
            !isEditing && activeSender === "them"
              ? "Message from them"
              : "Text message"
          }
          placeholderTextColor={colors.placeholder}
          multiline
        />
        <Pressable
          style={[
            styles.sendButton,
            { backgroundColor: sendColor },
            !canSend && styles.sendDisabled,
          ]}
          onPress={handleSend}
          disabled={!canSend}
        >
          <Ionicons
            name={isEditing ? "checkmark" : "send"}
            size={20}
            color="#FFFFFF"
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  banner: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  bannerLabel: {
    fontSize: 14,
  },
  cancel: {
    fontSize: 14,
    fontWeight: "600",
  },
  senderRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  senderLabel: {
    fontSize: 14,
    marginRight: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 14,
    marginRight: 6,
  },
  chipText: {
    fontSize: 14,
  },
  chipTextActive: {
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  input: {
    flex: 1,
    maxHeight: 120,
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 11,
    fontSize: 16,
    marginRight: 8,
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },
  sendDisabled: {
    opacity: 0.4,
  },
});