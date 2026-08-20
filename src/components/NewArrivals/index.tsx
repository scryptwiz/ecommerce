import { colors } from "@/constant/colors";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";
import { Link } from "expo-router";

import { products } from "@/data/products";

export default function NewArrivals() {
  return (
    <View className="mt-8">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-5">
        <Text className="text-xl font-sans-bold text-appBlack">
          New Arrival
        </Text>
        <Pressable>
          <Text className="text-primary font-sans-semibold text-base">
            See all
          </Text>
        </Pressable>
      </View>

      {/* Product List */}
      <View className="flex-row justify-between gap-4">
        {products.map((item) => (
          <Link href={{ pathname: "/details", params: { id: item.id } }} key={item.id} asChild>
            <Pressable className="flex-1">
              {/* Image Container */}
              <View className="bg-[#EAEAEA] rounded-3xl h-56 w-full relative overflow-hidden items-center justify-center">
                <Image
                  source={item.image}
                  style={{ width: "100%", height: "100%" }}
                  contentFit="cover"
                />
                {/* Favorite Button */}
                <Pressable className="absolute top-3 right-3 bg-white w-9 h-9 rounded-full items-center justify-center">
                  <Ionicons
                    name="heart-outline"
                    size={20}
                    color={colors.iconMuted}
                  />
                </Pressable>
              </View>

              {/* Product Info */}
              <View className="mt-3">
                <Text className="text-appBlack font-sans-medium text-lg">
                  {item.title}
                </Text>
                <View className="flex-row items-center gap-1.5 mt-1">
                  <Ionicons name="star" size={14} color="#FBBF24" />
                  <Text className="text-appBlack font-sans-medium text-xs">
                    {item.rating}
                  </Text>
                  <Text className="text-[#9E9E9E] font-sans text-xs">
                    {item.reviews}
                  </Text>
                </View>
                <Text className="text-appBlack font-sans-medium text-lg mt-1.5">
                  {item.price}
                </Text>
              </View>
            </Pressable>
          </Link>
        ))}
      </View>
    </View>
  );
}
