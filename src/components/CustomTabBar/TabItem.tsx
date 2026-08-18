import { colors } from "@/constant/colors";
import { Image } from "expo-image";
import { useEffect } from "react";
import { Pressable } from "react-native";
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { TabItemProps } from "./types";

export function TabItem({
  route,
  index,
  state,
  descriptors,
  navigation,
}: TabItemProps) {
  const focused = state.index === index;

  const progress = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(focused ? 1 : 0, { duration: 250 });
  }, [focused]);

  const onPress = () => {
    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });
    if (!focused && !event.defaultPrevented) {
      navigation.navigate(route.name as never);
    }
  };

  const containerStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ["transparent", "#E4F3BD"],
    ),
    paddingRight: interpolate(progress.value, [0, 1], [16, 20]),
    paddingLeft: interpolate(progress.value, [0, 1], [16, 4]),
    paddingTop: 4,
    paddingBottom: 4,
  }));

  const iconContainerStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ["transparent", "#A1C249"],
    ),
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    maxWidth: interpolate(progress.value, [0, 1], [0, 150]),
    marginLeft: interpolate(progress.value, [0, 1], [0, 8]),
  }));

  let IconSource = require("@/assets/svg/Home.svg");
  if (route.name === "cart") IconSource = require("@/assets/svg/Buy.svg");
  else if (route.name === "favorites")
    IconSource = require("@/assets/svg/Union.svg");
  else if (route.name === "profile")
    IconSource = require("@/assets/svg/Profile.svg");

  return (
    <Pressable onPress={onPress}>
      <Animated.View
        className="flex-row items-center rounded-full"
        style={containerStyle}
      >
        <Animated.View
          className="rounded-full items-center justify-center w-11 h-11"
          style={iconContainerStyle}
        >
          <Image
            source={IconSource}
            style={{ width: 22, height: 22, tintColor: colors.appBlack }}
            contentFit="contain"
          />
        </Animated.View>
        <Animated.Text
          style={[textStyle, { overflow: "hidden" }]}
          numberOfLines={1}
          className="font-sans-medium text-appBlack text-base"
        >
          {descriptors[route.key]?.options?.title ?? route.name}
        </Animated.Text>
      </Animated.View>
    </Pressable>
  );
}
