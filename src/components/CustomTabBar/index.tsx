import { View } from "react-native";
import { TabItem } from "./TabItem";
import { CustomTabBarProps } from "./types";

export function CustomTabBar({
  state,
  descriptors,
  navigation,
}: CustomTabBarProps) {
  return (
    <View className="absolute bottom-10 left-5 right-5">
      <View className="flex-row bg-white rounded-full p-2 shadow-lg items-center justify-between border border-gray-100">
        {state.routes.map((route, index) => (
          <TabItem
            key={route.key}
            route={route}
            index={index}
            state={state}
            descriptors={descriptors}
            navigation={navigation}
          />
        ))}
      </View>
    </View>
  );
}
