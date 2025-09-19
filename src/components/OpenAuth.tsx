import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";

import { AntDesign, Feather } from "@expo/vector-icons";

const OpenAuth = () => {
  return (
    <View className="border-t-[1px] border-gray-500 w-full py-8">
      <Text className="text-gray-600 text-xl text-center">
        Or continue with:
      </Text>
      <View className="flex flex-row items-center justify-center gap-9 mt-6">
        <TouchableOpacity className="w-[50px] h-[50px] rounded-[25px] bg-white flex items-center justify-center">
          <AntDesign name="google" size={24} color="red" />
        </TouchableOpacity>

        <TouchableOpacity className="w-[50px] h-[50px] rounded-[25px] bg-white flex items-center justify-center">
          <Feather name="facebook" size={24} color="#1877f2" />
        </TouchableOpacity>

        <TouchableOpacity className="w-[50px] h-[50px] rounded-[25px] bg-white flex items-center justify-center">
          <AntDesign name="apple" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OpenAuth;

const styles = StyleSheet.create({});
