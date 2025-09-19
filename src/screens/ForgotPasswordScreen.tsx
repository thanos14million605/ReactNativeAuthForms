import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import AuthHeader from "../components/AuthHeader";
import TextInputFieldEmail from "../components/TextInputFieldEmail";

const ForgotPasswordScreen = () => {
  return (
    <View className="flex flex-col items-center justify-center h-full gap-10">
      <AuthHeader
        title="Forgot Password"
        subtitle="Enter your email address to receive password reset OTP and regain access to your account."
      />
      <View className="w-full flex flex-col gap-4">
        <TextInputFieldEmail placeholderText="Email" />
      </View>
      <TouchableOpacity className="w-full">
        <Text className="w-full text-center text-white text-xl py-2 bg-cyan-600 rounded-3xl">
          Continue
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({});
