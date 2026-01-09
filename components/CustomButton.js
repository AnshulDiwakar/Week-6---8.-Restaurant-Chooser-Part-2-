import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function CustomButton({ text, onPress, disabled }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        disabled ? styles.buttonDisabled : {}
      ]}
    >
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "90%",
    backgroundColor: "#ff0000",
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    alignItems: "center"
  },
  buttonDisabled: {
    backgroundColor: "#aaa"
  },
  buttonText: {
    color: "#fff",
    fontSize: 18
  }
});
