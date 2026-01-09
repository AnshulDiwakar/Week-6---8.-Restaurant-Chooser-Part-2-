import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function CustomTextInput({
  label,
  value,
  onChangeText,
  error,
  ...props
}) {
  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={[
          styles.input,
          error ? styles.errorBorder : {}
        ]}
        {...props}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginLeft: 10,
    marginBottom: 3,
    fontSize: 14
  },
  input: {
    borderWidth: 2,
    borderColor: "#c0c0c0",
    borderRadius: 8,
    padding: 10,
    marginLeft: 10,
    marginRight: 10
  },
  errorBorder: {
    borderColor: "red"
  },
  errorText: {
    color: "red",
    marginLeft: 10,
    marginTop: 3,
    fontSize: 12
  }
});
