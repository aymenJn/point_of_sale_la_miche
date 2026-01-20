import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

const AppButton = ({ onPress, title, style, textStyle }) => {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [
      styles.appButtonContainer,
      style,
      pressed && styles.appButtonPressed // Apply a different style when pressed
    ]}>
      <Text style={[styles.appButtonText, textStyle]}>{title}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  appButtonContainer: {
    elevation: 8, // Shadow for Android
    backgroundColor: "#007bff",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom : 30,
maxWidth : 100
   
  },
  appButtonPressed: {
    opacity: 0.7, // Visual feedback for pressed state
  },
  appButtonText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "bold",
    alignSelf: "center"
  }
});

export default AppButton;