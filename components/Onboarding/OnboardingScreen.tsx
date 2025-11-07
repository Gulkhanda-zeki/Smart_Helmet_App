import { Ionicons } from '@expo/vector-icons';
import { Image, ImageSource } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface OnboardingScreenProps {
  imageSource: ImageSource;
  title: string;
  subtitle?: string ;
  onNext: () => void;
  onSkip?: () => void;
  backgroundColor?: string;
  buttonColor?: string;
  textColor?: string;
  showSkip?: boolean;
  buttonIcon?: keyof typeof Ionicons.glyphMap;
  buttonText?: string;
  totalSteps?: number;
  currentStep?: number;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  imageSource,
  title,
  subtitle,
  onNext,
  onSkip,
  backgroundColor = '#1A1F00',
  buttonColor = '#FFFFFF',
  textColor = '#FFFFFF',
  showSkip = true,
  buttonIcon = 'chevron-forward',
  buttonText,
  totalSteps = 0,
  currentStep = 0,
  style,
  titleStyle,
  subtitleStyle,
}) => {
  return (
    <SafeAreaView style={[styles.container, { backgroundColor }, style]}>
      <StatusBar style="light" />

      {/* Skip Button */}
      {showSkip && onSkip && (
        <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
          <Text style={[styles.skipButtonText, { color: textColor }]}>Skip</Text>
        </TouchableOpacity>
      )}

      {/* Illustration */}
      <View style={styles.illustrationContainer}>
        <Image
          source={imageSource}
          style={styles.illustrationImage}
          contentFit="contain"
          transition={200}
        />
      </View>

      {/* Text Content */}
      <View style={styles.textContent}>
        {Array.isArray(title)
          ? title.map((line, i) => (
              <Text key={i} style={[styles.title, { color: textColor }, titleStyle]}>
                {line}
              </Text>
            ))
          : <Text style={[styles.title, { color: textColor }, titleStyle]}>{title}</Text>}

        {subtitle &&
          (Array.isArray(subtitle)
            ? subtitle.map((line, i) => (
                <Text
                  key={i}
                  style={[styles.subtitle, { color: textColor }, subtitleStyle]}
                >
                  {line}
                </Text>
              ))
            : <Text style={[styles.subtitle, { color: textColor }, subtitleStyle]}>
                {subtitle}
              </Text>
          )}
      </View>

      {/* Pagination Dots */}
      {totalSteps > 1 && (
        <View style={styles.paginationContainer}>
          {Array.from({ length: totalSteps }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentStep ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>
      )}

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.nextButton, { backgroundColor: buttonColor }]}
        onPress={onNext}
        activeOpacity={0.8}
      >
        {buttonText ? (
          <Text style={styles.buttonText}>{buttonText}</Text>
        ) : (
          <Ionicons name={buttonIcon} size={24} color="#000" />
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  skipButtonText: {
    fontSize: 18,
    fontWeight: '400',
    textAlign: 'center',
  },
  illustrationContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
    paddingHorizontal: 20,
  },
  illustrationImage: {
    width: 300,
    height: 300,
  },
  textContent: {
    alignItems: 'center',
    paddingHorizontal: 40,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 22,
    opacity: 0.9,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
  },
  inactiveDot: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  nextButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 16,
  },
});
