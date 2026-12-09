import { useColorScheme } from "react-native";

export const lightColors = {
  background: "#F2F4F9",
  card: "#FFFFFF",
  text: "#1B1B1F",
  subtext: "#6B6E76",
  border: "#E1E3E8",
  primary: "#4F8EF7",
  onPrimary: "#FFFFFF",
  bubbleMine: "#4F8EF7",
  bubbleMineText: "#FFFFFF",
  bubbleMineTime: "rgba(255,255,255,0.75)",
  bubbleTheirs: "#E4E6EB",
  bubbleTheirsText: "#111111",
  bubbleTheirsTime: "#777777",
  inputText: "#1B1B1F",
  placeholder: "#8A8D96",
  sendThem: "#8E8E93",
  danger: "#D93025",
  overlay: "rgba(0,0,0,0.4)",
  sheet: "#FFFFFF",
};

export type Colors = typeof lightColors;

export const darkColors: Colors = {
  background: "#0F1013",
  card: "#1C1D22",
  text: "#ECECF0",
  subtext: "#9A9CA5",
  border: "#2C2D33",
  primary: "#4F8EF7",
  onPrimary: "#FFFFFF",
  bubbleMine: "#3D7BE0",
  bubbleMineText: "#FFFFFF",
  bubbleMineTime: "rgba(255,255,255,0.7)",
  bubbleTheirs: "#2A2B31",
  bubbleTheirsText: "#ECECF0",
  bubbleTheirsTime: "#9A9CA5",
  inputText: "#ECECF0",
  placeholder: "#7C7E87",
  sendThem: "#5F6168",
  danger: "#FF6B6B",
  overlay: "rgba(0,0,0,0.6)",
  sheet: "#1C1D22",
};

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  return { isDark, colors: isDark ? darkColors : lightColors };
}