import { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Pressable,
  Platform,
  ToastAndroid,
  StyleSheet,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import MessageBubble from "@/components/MessageBubble";
import DateSeparator from "@/components/DateSeparator";
import ComposeBar from "@/components/ComposeBar";
import RepliesDisabledNotice from "@/components/RepliesDisabledNotice";
import MessageActionSheet from "@/components/MessageActionSheet";
import { Message } from "@/data/message";
import { useChat } from "@/context/ChatContext";
import { formatDayLabel, startOfDay } from "@/utils/date";
import { useTheme } from "@/theme";

type ListItem =
  | { type: "date"; id: string; label: string }
  | { type: "message"; id: string; message: Message };

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { conversations, messages, sendMessage, editMessage, deleteMessage } =
    useChat();
  const conversation = conversations.find((c) => c.id === id);
  const chatMessages = messages[id] ?? [];
  const listRef = useRef<FlatList<ListItem>>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selected, setSelected] = useState<Message | null>(null);
  const [unlocked, setUnlocked] = useState(false);

  const repliesDisabled = conversation?.repliesDisabled ?? false;
  const showNotice = repliesDisabled && !unlocked && editingId === null;

  const items = useMemo<ListItem[]>(() => {
    const result: ListItem[] = [];
    let lastDay: number | null = null;

    for (const message of chatMessages) {
      const day = startOfDay(message.timestamp);
      if (day !== lastDay) {
        result.push({
          type: "date",
          id: `date-${day}`,
          label: formatDayLabel(message.timestamp),
        });
        lastDay = day;
      }
      result.push({ type: "message", id: message.id, message });
    }
    return result;
  }, [chatMessages]);

  const editingMessage = chatMessages.find((m) => m.id === editingId);
  const editingText = editingMessage ? editingMessage.text : null;

  if (!conversation) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Conversation not found</Text>
      </View>
    );
  }

  const handleCopy = async (message: Message) => {
    setSelected(null);
    await Clipboard.setStringAsync(message.text);
    if (Platform.OS === "android") {
      ToastAndroid.show("Message copied", ToastAndroid.SHORT);
    }
  };

  const handleEdit = (message: Message) => {
    setSelected(null);
    setEditingId(message.id);
  };

  const handleDelete = (message: Message) => {
    setSelected(null);
    deleteMessage(conversation.id, message.id);
  };

  const handleSend = (text: string, sender: Message["sender"]) => {
    if (editingId) {
      editMessage(conversation.id, editingId, text);
      setEditingId(null);
    } else {
      sendMessage(conversation.id, text, sender);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: conversation.name,
          headerRight: () => (
            <Pressable
              hitSlop={10}
              onPress={() =>
                router.push({
                  pathname: "/edit_contact",
                  params: { id: conversation.id },
                })
              }
            >
              <Ionicons name="create-outline" size={24} color={colors.text} />
            </Pressable>
          ),
        }}
      />
      <FlatList
        ref={listRef}
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          item.type === "date" ? (
            <DateSeparator label={item.label} />
          ) : (
            <MessageBubble
              message={item.message}
              onLongPress={() => setSelected(item.message)}
            />
          )
        }
        contentContainerStyle={styles.list}
        onContentSizeChange={() =>
          listRef.current?.scrollToEnd({ animated: true })
        }
      />

      {showNotice ? (
        <RepliesDisabledNotice onUnlock={() => setUnlocked(true)} />
      ) : (
        <ComposeBar
          onSend={handleSend}
          editingText={editingText}
          onCancelEdit={() => setEditingId(null)}
          lockedSender={repliesDisabled ? "them" : undefined}
        />
      )}

      <MessageActionSheet
        message={selected}
        onClose={() => setSelected(null)}
        onCopy={handleCopy}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  list: {
    padding: 12,
  },
});