import { useMemo, useState } from "react";
import {
  FlatList,
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ConversationItem from "@/components/ConversationItem";
import { useChat } from "@/context/ChatContext";
import { useTheme } from "@/theme";

export default function Index() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { conversations, resetData } = useChat();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q)
    );
  }, [conversations, query]);

  const handleReset = () =>
    Alert.alert("Reset data", "Restore the original sample chats?", [
      { text: "Reset", style: "destructive", onPress: resetData },
      { text: "Cancel", style: "cancel" },
    ]);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Messages</Text>
        <Pressable onPress={handleReset} hitSlop={10}>
          <Ionicons name="refresh" size={22} color={colors.subtext} />
        </Pressable>
      </View>

      <View style={[styles.search, { backgroundColor: colors.card }]}>
        <Ionicons name="search" size={18} color={colors.subtext} />
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          value={query}
          onChangeText={setQuery}
          placeholder="Search conversations"
          placeholderTextColor={colors.placeholder}
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery("")} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={colors.subtext} />
          </Pressable>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ConversationItem conversation={item} />}
        ItemSeparatorComponent={() => <View style={styles.gap} />}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.subtext }]}>
            No conversations found
          </Text>
        }
      />

      <Pressable
        onPress={() => router.push("/new")}
        style={[
          styles.fab,
          { backgroundColor: colors.primary, bottom: 20 + insets.bottom },
        ]}
      >
        <Ionicons name="chatbubble-ellipses" size={22} color={colors.onPrimary} />
        <Text style={[styles.fabText, { color: colors.onPrimary }]}>
          Start chat
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 12,
    marginBottom: 12,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 23,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginHorizontal: 10,
    paddingVertical: 0,
  },
  list: {
    paddingHorizontal: 12,
    paddingBottom: 120,
  },
  gap: {
    height: 8,
  },
  empty: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 15,
  },
  fab: {
    position: "absolute",
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  fabText: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 10,
  },
});