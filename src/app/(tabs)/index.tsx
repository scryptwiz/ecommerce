import Categories from "@/components/Categories";
import HeroSection from "@/components/HeroSection";
import NewArrivals from "@/components/NewArrivals";
import SearchInput from "@/components/SearchInput";
import TopNavigation from "@/components/TopNavigation";
import { BlurView } from "expo-blur";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeTab() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-appWhite">
      <ScrollView
        className="flex-1 px-7"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-32"
      >
        {/* Spacer to push content below the absolute header */}
        <View style={{ height: insets.top + 60 }} />

        <SearchInput />
        <HeroSection />
        <Categories />
        <NewArrivals />
      </ScrollView>

      {/* Blurred Native Header */}
      <BlurView
        intensity={90}
        tint="light"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          elevation: 10,
        }}
      >
        <View className="px-7">
          <TopNavigation />
        </View>
      </BlurView>
    </View>
  );
}
