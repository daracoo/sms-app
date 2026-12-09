import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useChat } from "@/context/ChatContext";
import { useTheme } from "@/theme";

export default function EditContactScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { conversations, updateContact } = useChat();
  const conversation = conversations.find((c) => c.id === id);

  const [name, setName] = useState(conversation?.name ?? "");
  const [phone, setPhone] = useState(conversation?.phone ?? "");

  if (!conversation) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Conversation not found</Text>
      </View>
    );
  }

  const canSave = phone.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    updateContact(conversation.id, name, phone);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.label, { color: colors.subtext }]}>Name</Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        value={name}
        onChangeText={setName}
        placeholder="Contact name"
        placeholderTextColor={colors.placeholder}
      />

      <Text style={[styles.label, { color: colors.subtext }]}>Phone number</Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        value={phone}
        onChangeText={setPhone}
        placeholder="Phone number"
        placeholderTextColor={colors.placeholder}
        keyboardType="phone-pad"
      />

      <Pressable
        style={[
          styles.saveButton,
          { backgroundColor: colors.primary },
          !canSave && styles.saveDisabled,
        ]}
        onPress={handleSave}
        disabled={!canSave}
      >
        <Text style={styles.saveText}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 16,
  },
  saveButton: {
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 28,
  },
  saveDisabled: {
    opacity: 0.4,
  },
  saveText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});