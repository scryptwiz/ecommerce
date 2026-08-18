import { colors } from "@/constant/colors";
import { Image } from "expo-image";
import { Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import HeroButton from "./HeroButton";

const slide = {
  badge: "Limited Offer",
  headline: "First Purchase Enjoy\na Special Offer",
  buttonLabel: "Shop Now",
  image: require("@/assets/images/hero_img.png"),
};

// Wave shape dimensions
const W = 160;
const H = 26; // height of the wave sides
const PW = 24; // half-width of the flat plateau (plateau spans W/2±PW)
const R = 6; // top corner radius

// Smooth symmetrical wave with rounded corners at top:
// Cubic bezier curves up → quadratic bezier smoothly rounds corner → flat plateau → quadratic bezier rounds corner → curve down
const WAVE_PATH = [
  `M 0 ${H}`,
  `C 25 ${H} ${W / 2 - PW - 10} 8 ${W / 2 - PW - R} 7`, // smooth curve up to near left corner
  `Q ${W / 2 - PW} 3 ${W / 2 - PW + R} 3`, // round top-left corner
  `L ${W / 2 + PW - R} 3`, // flat plateau top
  `Q ${W / 2 + PW} 3 ${W / 2 + PW + R} 7`, // round top-right corner
  `C ${W / 2 + PW + 10} 8 ${W - 25} ${H} ${W} ${H}`, // smooth curve down from right edge
  "Z",
].join(" ");

export default function HeroSection() {
  return (
    <View className="bg-primary rounded-3xl overflow-hidden h-56 flex-row relative mt-5">
      {/* Left: text content */}
      <View className="flex-1 pt-7 pl-6 pb-4 z-10">
        {/* Badge */}
        <View className="self-start bg-appBlack rounded-full px-4 py-1.5">
          <Text className="text-white text-xs font-semibold font-sans">
            {slide.badge}
          </Text>
        </View>

        {/* Headline */}
        <Text className="text-appBlack text-lg font-black font-sans leading-6 mt-2.5">
          {slide.headline}
        </Text>

        {/* Button */}
        <View className="mt-7">
          <HeroButton label={slide.buttonLabel} />
        </View>
      </View>

      {/* Right: hero image */}
      <Image
        source={slide.image}
        style={{ width: 165 }}
        className="absolute right-0 top-0 bottom-0"
        contentFit="cover"
        contentPosition="top center"
      />

      {/* Dot indicators — smooth SVG wave shape */}
      <View className="absolute bottom-0 left-0 right-0 items-center z-10">
        <View style={{ width: W, height: H }}>
          {/* SVG wave background */}
          <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            <Path d={WAVE_PATH} fill={colors.appWhite} />
          </Svg>

          {/* Dots — positioned at the top flat plateau */}
          <View
            className="absolute inset-0 mt-3 flex-row items-center justify-center gap-1.5"
            style={{ height: R * 2 }}
          >
            <View className="h-[7px] w-[7px] rounded-full bg-divider" />
            <View className="h-[7px] w-5 rounded-full bg-primary" />
            <View className="h-[7px] w-[7px] rounded-full bg-divider" />
          </View>
        </View>
      </View>
    </View>
  );
}
