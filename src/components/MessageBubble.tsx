import { Pressable, Text, StyleSheet } from "react-native";
import { Message } from "@/data/message";
import { formatTime } from "@/utils/date";
import { useTheme } from "@/theme";

const DATE_TIME = /(\d{2}\.\d{2}\.\d{4}\s\d{2}:\d{2})/;

type Props = {
  message: Message;
  onLongPress?: () => void;
};

export default function MessageBubble({ message, onLongPress }: Props) {
  const { colors } = useTheme();
  const isMe = message.sender === "me";

  return (
    <Pressable
      onLongPress={onLongPress}
      style={[
        styles.bubble,
        isMe ? styles.mine : styles.theirs,
        { backgroundColor: isMe ? colors.bubbleMine : colors.bubbleTheirs },
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: isMe ? colors.bubbleMineText : colors.bubbleTheirsText },
        ]}
      >
        {message.text.split(DATE_TIME).map((part, i) =>
          i % 2 === 1 ? (
            <Text key={i} style={styles.underline}>
              {part}
            </Text>
          ) : (
            part
          ),
        )}
      </Text>
      <Text
        style={[
          styles.time,
          { color: isMe ? colors.bubbleMineTime : colors.bubbleTheirsTime },
        ]}
      >
        {formatTime(message.timestamp)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: "78%",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginVertical: 3,
  },
  underline: {
    textDecorationLine: "underline",
  },
  mine: {
    alignSelf: "flex-end",
    borderBottomRightRadius: 5,
  },
  theirs: {
    alignSelf: "flex-start",
    borderBottomLeftRadius: 5,
  },
  text: {
    fontSize: 16,
  },
  time: {
    fontSize: 11,
    marginTop: 2,
    alignSelf: "flex-end",
  },
});
