import { View, Text, StyleSheet, StatusBar } from "react-native";
import React from "react";
import CategoriesScreen from "./screens/CategoriesScreen";

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <CategoriesScreen />
    </>
  );
}

const styles = StyleSheet.create();
