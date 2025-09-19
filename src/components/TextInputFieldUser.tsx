import { StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";

const TextInputFieldUser = () => {
  return (
    <View className="relative">
      <AntDesign
        name="user"
        size={18}
        color="#000022"
        className="absolute z-10 top-5 left-3 pointer-events-none"
      />
      <TextInput
        className="bg-white text-gray-500 w-full py-3 rounded-3xl px-12 placeholder:text-lg"
        placeholder="Name"
      />
    </View>
  );
};

export default TextInputFieldUser;

const styles = StyleSheet.create({});
