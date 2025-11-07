import OnboardingScreen from '@/components/Onboarding/OnboardingScreen';
import { useRouter } from 'expo-router';
import React from 'react';

export default function OnboardingScreen3() {
  const router = useRouter();

  return (
    <OnboardingScreen
      imageSource={require('@/assets/images/onboarding-3.png')}
      title="Ready to Ride?"
      subtitle="Let's get started with your first booking now."
      onNext={() => router.replace('/login')}
      onSkip={() => router.replace('/login')}
      totalSteps={3}
      currentStep={2}
    />
  );
}
