import React from "react";
import { View, Text, StyleSheet } from "react-native";

let NativeVideo = null;
try {
  const videoModule = require("react-native-video");
  NativeVideo = videoModule?.default || videoModule;
} catch (error) {
  NativeVideo = null;
}

const CompatVideo = (props) => {
  if (NativeVideo) {
    return <NativeVideo {...props} />;
  }

  return (
    <View style={[styles.fallback, props.style]}>
      <Text style={styles.label}>Video is unavailable in Expo Go</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fallback: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E5E7EB",
  },
  label: {
    fontSize: 12,
    color: "#374151",
    textAlign: "center",
    paddingHorizontal: 10,
  },
});

export default CompatVideo;
