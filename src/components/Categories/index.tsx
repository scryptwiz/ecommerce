import { Pressable, Text, View } from "react-native";

const categories = [
  {
    id: "1",
    title: "Men's\noutfit",
    image: require("@/assets/images/categories/men.png"),
    imageStyle: { width: 65, height: 110, right: 0, bottom: 0 },
  },
  {
    id: "2",
    title: "woman's\noutfit",
    image: require("@/assets/images/categories/women.png"),
    imageStyle: { width: 65, height: 110, right: 0, bottom: 0 },
  },
  {
    id: "3",
    title: "Men's\nfootwears",
    image: require("@/assets/images/categories/shoes.png"),
    imageStyle: { width: 85, height: 95, right: -15, bottom: 0 },
  },
];

export default function Categories() {
  return (
    <View className="mt-8">
      {/* Header */}
      <View className="flex-row justify-between items-center">
        <Text className="text-xl font-sans-bold text-appBlack">Categories</Text>
        <Pressable>
          <Text className="text-primary font-sans-semibold text-base">
            See all
          </Text>
        </Pressable>
      </View>

      {/* Cards */}
      <View className="flex-row justify-between gap-3">
        {categories.map((item) => (
          <View
            key={item.id}
            className="flex-1 bg-[#EFEFEF] rounded-2xl h-20 pl-3 justify-center mt-4"
          >
            <Text className="font-sans-medium text-appBlack text-[13px] leading-5 z-10 relative">
              {item.title}
            </Text>
            {/* <Image
              source={item.image}
              style={[{ position: "absolute", zIndex: 1 }, item.imageStyle]}
              contentFit="contain"
              contentPosition="bottom right"
            /> */}
          </View>
        ))}
      </View>
    </View>
  );
}
