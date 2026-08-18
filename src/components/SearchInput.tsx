import { colors } from "@/constant/colors";
import { Image } from "expo-image";
import { TextInput, View } from "react-native";

export default function SearchInput() {
  return (
    <View
      className="flex-row items-center bg-white rounded-full px-4 mt-5"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 4,
        height: 52,
      }}
    >
      {/* Search Icon */}
      <Image
        source={require("@/assets/svg/Search.svg")}
        style={{ width: 18, height: 18, tintColor: colors.iconMuted }}
        contentFit="contain"
      />

      {/* Text Input */}
      <TextInput
        placeholder="what are you looking for?"
        placeholderTextColor={colors.placeholder}
        className="flex-1 mx-3 text-appBlack"
        style={{ fontFamily: "SpaceGrotesk" }}
      />

      {/* Divider */}
      <View
        style={{
          width: 1,
          height: 22,
          backgroundColor: colors.divider,
          marginRight: 12,
        }}
      />

      {/* Filter Icon */}
      <Image
        source={require("@/assets/svg/Filter.svg")}
        style={{ width: 20, height: 20, tintColor: colors.appBlack }}
        contentFit="contain"
      />
    </View>
  );
}
