import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { Entypo, Feather } from "@expo/vector-icons";

type TextInputFieldPasswordProps = {
  placeholderText: string;
};

const TextInputFieldPassword: React.FC<TextInputFieldPasswordProps> = ({
  placeholderText,
}) => {
  const [isShowPassword, setIsShowPassword] = useState(false);

  return (
    <View className="relative">
      <Entypo
        name="lock"
        size={18}
        color="#000022"
        className="absolute z-10 top-5 left-3 pointer-events-none"
      />
      <TextInput
        className="bg-white text-gray-500 w-full py-3 rounded-3xl px-12 placeholder:text-lg placeholder:font-normal"
        placeholder={placeholderText}
        secureTextEntry={!isShowPassword}
      />
      <Pressable
        onPress={() => setIsShowPassword((show) => !show)}
        style={{
          position: "absolute",
          top: 12,
          right: 20,
        }}
      >
        <Feather
          name={`${isShowPassword ? "eye-off" : "eye"}`}
          size={24}
          color="#002"
        />
      </Pressable>
      {/* TODO (tomorrow morning): I will use name="eye-off" if user clicks to see plain text password */}
    </View>
  );
};

export default TextInputFieldPassword;

const styles = StyleSheet.create({});
