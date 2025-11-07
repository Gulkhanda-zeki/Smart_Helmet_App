import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OnboardingScreen = () => {
  const router = useRouter();

  const handleCirclePress = () => {
    // Navigate to first onboarding screen
    router.push('/onboarding');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.circle}
          onPress={handleCirclePress}
          activeOpacity={0.9}
        >
          <Text style={styles.text}>Smart Helmet</Text>
          <Text style={styles.text}>& Bike Care</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1F00', // Dark olive green/black background
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  circle: {
    width: 220,
    height: 220,
    borderRadius: 110, // Makes it a perfect circle
    backgroundColor: '#BFFF00', // Bright yellow-green (lime)
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#BFFF00',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 10, // For Android shadow
  },
  text: {
    color: '#000000',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 28,
  },
});

export default OnboardingScreen;