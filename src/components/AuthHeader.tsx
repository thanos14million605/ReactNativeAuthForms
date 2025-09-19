import { StyleSheet, Text, View } from "react-native";
import React from "react";

type AuthHeaderProps = {
  title: string;
  subtitle: string;
};

const AuthHeader: React.FC<AuthHeaderProps> = ({ title, subtitle }) => {
  return (
    <View className="flex flex-col gap-3">
      <Text className="text-slate-900 text-4xl text-center">{title}</Text>
      <Text className="text-gray-500 text-lg text-center">{subtitle}</Text>
    </View>
  );
};

export default AuthHeader;

const styles = StyleSheet.create({});
