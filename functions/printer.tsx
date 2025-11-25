 import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, Linking } from 'react-native';

 export  const connectPrinter = async () => {
    try {
      // Open Rawbt app to ensure it's running
      await Linking.openURL('rawbt:');
      Alert.alert('Success', 'Rawbt app opened successfully! Make sure your printer is connected via USB.');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to open Rawbt app. Please make sure it is installed.');
    }
  };

  export const printSampleReceipt = async () => {
    try {
      // Create the raw text command
      const text = 
        '\x1B\x40' +          // Initialize printer
        '\x1B\x61\x01' +      // Center alignment
        '--------------------------------\n' +
        '\x1B\x21\x10' +      // Double height text
        'SAMPLE RECEIPT\n' +
        '\x1B\x21\x00' +      // Normal text
        '--------------------------------\n' +
        'Date: ' + new Date().toLocaleString() + '\n' +
        'Order #: 12345\n' +
        '--------------------------------\n' +
        '\x1B\x61\x00' +      // Left alignment
        'Item 1               $10.00\n' +
        'Item 2               $15.00\n' +
        '--------------------------------\n' +
        'Total:              $25.00\n' +
        '\n\n\n' +           // Feed lines
        '\x1D\x56\x41\x03';  // Cut paper

      // Send raw text command to Rawbt
      await Linking.openURL('rawbt:' + encodeURIComponent(text));
      Alert.alert('Success', 'Print command sent successfully!');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to send print command');
    }
  };
