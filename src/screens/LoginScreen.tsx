import { StyleSheet, Text, View } from "react-native";
import React from "react";
import AuthHeader from "../components/AuthHeader";
import TextInputFieldPassword from "../components/TextInputFieldPassword";
import FormButton from "../components/FormButton";
import OpenAuth from "../components/OpenAuth";
import TextInputFieldEmail from "../components/TextInputFieldEmail";

const LoginScreen = () => {
  return (
    <View className="flex flex-col items-center justify-center h-full gap-10">
      <AuthHeader
        title="Log In"
        subtitle="Enter your email and password to access your account and securely manage your services"
      />
      <View className="w-full flex flex-col gap-4">
        <TextInputFieldEmail placeholderText="Email" />
        <TextInputFieldPassword placeholderText="Password" />
      </View>
      <FormButton
        authAction="Login"
        authActionMessage="Don't have an account?"
        authAlternateActionMessage="Sign up here"
      />
      <OpenAuth />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({});
