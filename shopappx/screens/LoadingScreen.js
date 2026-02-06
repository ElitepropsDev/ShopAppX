
import React from "react";
import { View, Image, StyleSheet, Text } from "react-native";

export default function LoadingScreen() {
  return (
    <View style={styles.container}>
      {/* App Logo */}
      <Image
        source={require("../assets/logo.png")} // replace with your logo path
        style={styles.logo}
      />

      {/* Optional App Name */}
      <Text style={styles.appName}>Elite Jobs</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff", // or your desired background
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    marginBottom: 20,
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FF6347", // tomato primary color
  },
});
