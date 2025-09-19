import { StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import { MaterialIcons } from "@expo/vector-icons";

type TextInputFieldEmailProps = {
  placeholderText: string;
};

const TextInputFieldEmail: React.FC<TextInputFieldEmailProps> = ({
  placeholderText,
}) => {
  return (
    <View className="relative">
      <MaterialIcons
        name="email"
        size={18}
        color="#000022"
        className="absolute z-10 top-5 left-3 pointer-events-none"
      />
      <TextInput
        className="bg-white text-gray-500 w-full py-3 rounded-3xl px-12 placeholder:text-lg"
        placeholder={placeholderText}
      />
    </View>
  );
};

export default TextInputFieldEmail;

const styles = StyleSheet.create({});
