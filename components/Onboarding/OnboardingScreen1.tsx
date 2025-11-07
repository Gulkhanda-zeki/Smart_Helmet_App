import OnboardingScreen from '@/components/Onboarding/OnboardingScreen';
import { useRouter } from 'expo-router';
import React from 'react';

export default function OnboardingScreen1() {
  const router = useRouter();

  return (
    <OnboardingScreen
      imageSource={require('@/assets/images/onboarding-1.png')}
      title={'Welcome to BikeCare!'}
      subtitle="Your trusted partner for all your bike maintenance needs."
      onNext={() => router.push('/onboarding2')}
       onSkip={() => router.replace('/login')}
      totalSteps={3}
      currentStep={0}
    />
  );
}
