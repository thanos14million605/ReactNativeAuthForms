import { ScrollView, StyleSheet, Text, View } from "react-native";
import React from "react";

import AuthHeader from "../components/AuthHeader";
import TextInputFieldUser from "../components/TextInputFieldUser";
import TextInputFieldEmail from "../components/TextInputFieldEmail";
import TextInputFieldPassword from "../components/TextInputFieldPassword";
import FormButton from "../components/FormButton";
import OpenAuth from "../components/OpenAuth";

const SignupScreen = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View className="flex flex-col items-center justify-center h-full gap-10 my-7">
        <AuthHeader
          title="Sign Up"
          subtitle="Create a new account to get started and enjoy seamless access to our features."
        />
        <View className="w-full flex flex-col gap-4">
          <TextInputFieldUser />
          <TextInputFieldEmail placeholderText="Email" />
          <TextInputFieldPassword placeholderText="Password" />
          <TextInputFieldPassword placeholderText="Confirm Password" />
        </View>
        <FormButton
          authAction="Create Account"
          authActionMessage="Have an account?"
          authAlternateActionMessage="Sign in here"
        />
        <OpenAuth />
      </View>
    </ScrollView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({});
