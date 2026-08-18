import HeroSection from "@/components/HeroSection";
import SearchInput from "@/components/SearchInput";
import TopNavigation from "@/components/TopNavigation";
import { View } from "react-native";

export default function HomeTab() {
  return (
    <View className="flex-1 bg-appWhite px-7">
      <TopNavigation />
      <SearchInput />
      <HeroSection />
    </View>
  );
}
