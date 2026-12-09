import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Conversation } from "@/data/conversations";
import { formatListTime } from "@/utils/date";
import { useTheme } from "@/theme";

const AVATAR_COLORS = [
  "#D9534F", "#D6457F", "#9B51B5", "#5C6BC0", "#2F8FD6",
  "#26998A", "#4CA454", "#E08A1E", "#8D6E63", "#607D8B",
];

const colorFor = (text: string) => {
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

const isNumberLike = (text: string) => /^[+\d\s-]+$/.test(text.trim());

type Props = {
  conversation: Conversation;
};

export default function ConversationItem({ conversation }: Props) {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.card },
        pressed && styles.pressed,
      ]}
      onPress={() =>
        router.push({
          pathname: "/chat/[id]",
          params: { id: conversation.id },
        })
      }
    >
      <View
        style={[styles.avatar, { backgroundColor: colorFor(conversation.name) }]}
      >
        {isNumberLike(conversation.name) ? (
          <Ionicons name="person" size={24} color="white" />
        ) : (
          <Text style={styles.avatarText}>
            {conversation.name.charAt(0).toUpperCase()}
          </Text>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.topLine}>
          <Text
            style={[styles.name, { color: colors.text }]}
            numberOfLines={1}
          >
            {conversation.name}
          </Text>
          <Text style={[styles.time, { color: colors.subtext }]}>
            {formatListTime(conversation.timestamp)}
          </Text>
        </View>
        <Text
          style={[styles.preview, { color: colors.subtext }]}
          numberOfLines={1}
        >
          {conversation.lastMessage}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 22,
  },
  pressed: {
    opacity: 0.8,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  avatarText: {
    color: "white",
    fontSize: 21,
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  topLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 3,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  time: {
    fontSize: 12,
  },
  preview: {
    fontSize: 14,
  },
});