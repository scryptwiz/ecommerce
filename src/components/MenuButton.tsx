import { Pressable, StyleProp, ViewStyle } from "react-native";

export default function MenuButton({
  children,
  onPress,
  className = "",
  style,
}: {
  children: React.ReactNode;
  onPress: () => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      className={`self-center bg-white rounded-full p-2.5 items-center justify-center ${className}`}
      style={[
        {
          shadowColor: "#000",
          shadowOffset: { width: 2, height: 2 },
          shadowOpacity: 0.08,
          elevation: 2,
        },
        style,
      ]}
      onPress={onPress}
    >
      {children}
    </Pressable>
  );
}
