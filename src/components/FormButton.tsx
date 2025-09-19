import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";

type FormButtonProps = {
  authAction: string;
  authActionMessage: string;
  authAlternateActionMessage: string;
};

const FormButton: React.FC<FormButtonProps> = ({
  authAction,
  authActionMessage,
  authAlternateActionMessage,
}) => {
  return (
    <View className="w-full flex flex-col gap-4">
      <TouchableOpacity className="w-full">
        <Text className="w-full text-center text-white text-xl py-2 bg-cyan-600 rounded-3xl">
          {authAction}
        </Text>
      </TouchableOpacity>
      <Text className="text-lg text-gray-500 text-center">
        {authActionMessage}{" "}
        <Text className="text-cyan-600 cursor-pointer">
          {authAlternateActionMessage}
        </Text>
      </Text>
    </View>
  );
};

export default FormButton;

const styles = StyleSheet.create({});
