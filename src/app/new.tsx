import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import ComposeBar from "@/components/ComposeBar";
import { useChat } from "@/context/ChatContext";
import { Message } from "@/data/message";
import { useTheme } from "@/theme";

export default function NewMessageScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { startConversation } = useChat();
  const [phone, setPhone] = useState("");

  const handleSend = (text: string, sender: Message["sender"]) => {
    const id = startConversation(phone, text, sender);
    router.replace({ pathname: "/chat/[id]", params: { id } });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.toRow, { backgroundColor: colors.card }]}>
        <Text style={[styles.toLabel, { color: colors.subtext }]}>To:</Text>
        <TextInput
          style={[styles.toInput, { color: colors.text }]}
          value={phone}
          onChangeText={setPhone}
          placeholder="Phone number"
          placeholderTextColor={colors.placeholder}
          keyboardType="phone-pad"
          autoFocus
        />
      </View>
      <View style={styles.spacer} />
      <ComposeBar onSend={handleSend} disabled={phone.trim().length === 0} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  toRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 12,
    marginTop: 4,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  toLabel: {
    fontSize: 16,
    marginRight: 8,
  },
  toInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 14,
  },
  spacer: {
    flex: 1,
  },
});