import { colors } from "@/constant/colors";
import { Image } from "expo-image";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MenuButton from "../MenuButton";

export default function TopNavigation() {
  const inset = useSafeAreaInsets();
  return (
    <View
      className="flex-row items-center justify-between py-2"
      style={{ paddingTop: inset.top + 10 }}
    >
      <MenuButton onPress={() => {}} className="ml-auto">
        <Image
          source={require("@/assets/svg/Bag.svg")}
          style={{ width: 22, height: 22, tintColor: colors.appBlack }}
          contentFit="contain"
        />
      </MenuButton>
    </View>
  );
}
