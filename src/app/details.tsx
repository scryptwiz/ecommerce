import { products } from "@/data/products";
import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function DetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();

  const [selectedSize, setSelectedSize] = useState("L");
  const [quantity, setQuantity] = useState(1);

  // Find the product, default to first if not found (for safety)
  const product = products.find((p) => p.id === id) || products[0];

  return (
    <View className="flex-1 bg-appWhite" style={{ paddingTop: insets.top }}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Top App Bar */}
      <View className="flex-row items-center justify-between px-6 pt-2 pb-4">
        <Pressable
          onPress={() => router.back()}
          className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm"
          style={{
            elevation: 2,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 },
          }}
        >
          <Ionicons name="chevron-back" size={22} color="#1A1A1A" />
        </Pressable>
        <Text className="text-lg font-sans-bold text-appBlack">Details</Text>
        <Pressable
          className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm"
          style={{
            elevation: 2,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 },
          }}
        >
          <Ionicons name="bag-outline" size={22} color="#1A1A1A" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-40"
        showsVerticalScrollIndicator={false}
      >
        {/* Image Gallery */}
        <View className="bg-[#E6E6E6] rounded-[36px] w-full h-[360px] items-center justify-center overflow-hidden">
          <Image
            source={product.image}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />
        </View>

        {/* Pagination Dots */}
        <View className="flex-row justify-center items-center gap-1.5 mt-5">
          <View className="w-2 h-2 rounded-full bg-[#D1D1D1]" />
          <View className="w-7 h-2 rounded-full bg-appBlack" />
          <View className="w-2 h-2 rounded-full bg-[#D1D1D1]" />
        </View>

        {/* Product Meta */}
        <View className="flex-row justify-between items-start mt-7">
          <View className="flex-1 mr-4">
            <Text className="text-[#9E9E9E] font-sans-medium text-sm">
              {product.category}
            </Text>
            <Text className="text-appBlack font-sans-medium text-[28px] mt-1 tracking-tight leading-8">
              {product.title}
            </Text>
          </View>
          <Pressable
            className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm mt-1"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 4 },
            }}
          >
            <Ionicons name="heart-outline" size={24} color="#9E9E9E" />
          </Pressable>
        </View>

        {/* Store Banner */}
        <View className="flex-row items-center justify-between mt-6">
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 rounded-xl bg-[#F0C99E] items-center justify-center overflow-hidden">
              <Ionicons
                name="person"
                size={28}
                color="white"
                style={{ marginTop: 8 }}
              />
            </View>
            <View>
              <View className="flex-row items-center gap-1">
                <Text className="text-appBlack font-sans-bold text-[16px]">
                  Velora Store
                </Text>
                <MaterialIcons name="verified" size={16} color="#1A1A1A" />
              </View>
              <Text className="text-[#9E9E9E] font-sans-medium text-[13px] mt-0.5">
                Official store
              </Text>
            </View>
          </View>
          <Pressable className="bg-appBlack px-5 py-3 rounded-full flex-row items-center gap-1.5">
            <Ionicons name="checkmark-circle" size={16} color="white" />
            <Text className="text-white font-sans-semibold text-[13px]">
              Following
            </Text>
          </Pressable>
        </View>

        {/* Configuration (Size & QTY) */}
        <View className="flex-row justify-between items-end mt-8">
          {/* Sizes */}
          <View>
            <Text className="text-[#9E9E9E] font-sans-semibold text-[14px] mb-3">
              Select size
            </Text>
            <View className="flex-row gap-2.5">
              {["S", "M", "L", "XL"].map((size) => (
                <Pressable
                  key={size}
                  onPress={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-xl items-center justify-center ${selectedSize === size ? "bg-primary" : "bg-[#EAEAEA]"}`}
                >
                  <Text
                    className={`font-sans-bold text-[15px] ${selectedSize === size ? "text-appBlack" : "text-appBlack"}`}
                  >
                    {size}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Quantity */}
          <View>
            <Text className="text-[#9E9E9E] font-sans-semibold text-[14px] mb-3 text-right">
              QTY
            </Text>
            <View className="flex-row items-center bg-[#EAEAEA] rounded-xl h-12 px-1">
              <Pressable
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-full items-center justify-center"
              >
                <Feather name="minus" size={16} color="#1A1A1A" />
              </Pressable>
              <Text className="font-sans-bold text-[16px] w-6 text-center text-appBlack">
                {quantity}
              </Text>
              <Pressable
                onPress={() => setQuantity(quantity + 1)}
                className="w-8 h-full items-center justify-center"
              >
                <Feather name="plus" size={16} color="#1A1A1A" />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Description */}
        <View className="mt-8">
          <Text className="text-[#9E9E9E] font-sans-semibold text-[14px] mb-2">
            Description
          </Text>
          <Text className="text-appBlack font-sans text-[15px] leading-6">
            {product.description}
          </Text>
        </View>
      </ScrollView>

      {/* Floating Action Bar (Bottom) */}
      <View
        className="absolute left-5 right-5 bg-appWhite rounded-[40px] px-6 py-4 flex-row justify-between items-center"
        style={{
          bottom: insets.bottom > 0 ? insets.bottom + 12 : 32,
          elevation: 15,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.15,
          shadowRadius: 25,
        }}
      >
        <View>
          <Text className="text-[#9E9E9E] font-sans-medium text-[13px]">
            Total price
          </Text>
          <Text className="text-appBlack font-sans-bold text-[26px] mt-0.5">
            {product.price}
          </Text>
        </View>
        <Pressable className="bg-primary flex-row items-center px-6 h-14 rounded-full gap-2">
          <Ionicons name="bag-outline" size={20} color="#1A1A1A" />
          <Text className="text-appBlack font-sans-semibold text-[16px]">
            Add to Cart
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
