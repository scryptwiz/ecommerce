import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type HeroButtonProps = {
  label: string;
  onPress?: () => void;
};

export default function HeroButton({ label, onPress }: HeroButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center self-start bg-appBlack rounded-full pl-6 pr-1 py-1 gap-3"
    >
      <Text className="text-white text-base font-semibold font-sans">
        {label}
      </Text>
      {/* Arrow circle */}
      <View className="bg-white items-center justify-center w-10 h-10 rounded-full">
        <Feather name="arrow-up-right" size={18} color="#1A1A1A" />
      </View>
    </Pressable>
  );
}
