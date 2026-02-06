import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, BackHandler, Platform } from "react-native";
import StackNavigator from "./navigation/StackNavigator";
import { Provider } from "react-redux";
import store from "./store";
import { ModalPortal } from "react-native-modals";
import { UserContext } from "./UserContext.js";
import React, { useEffect } from "react";
import { LogBox } from "react-native";

// GLOBAL: ignore specific warnings app-wide
LogBox.ignoreLogs([
  'Each child in a list should have a unique "key" prop',
  'Check the render method of `RCTView`',
  'VirtualizedLists should never be nested inside plain ScrollViews with the same orientation because it can break windowing and other functionality - use another VirtualizedList-backed container instead.'
]);

// 🟢 Global patch for old BackHandler.removeEventListener calls
if (!BackHandler.removeEventListener) {
  BackHandler.removeEventListener = () => {};
}

export default function App() {
  useEffect(() => {
    // Only handle hardware back button on Android
    if (Platform.OS === "android") {
      const backAction = () => false; // default back behavior
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );
      return () => subscription.remove();
    }
  }, []);

  return (
    <Provider store={store}>
      <UserContext>
        <StackNavigator />
        <ModalPortal />
      </UserContext>
    </Provider>
  );
}

const styles = StyleSheet.create({});
//Video time 6:18