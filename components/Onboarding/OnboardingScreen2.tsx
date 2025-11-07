import OnboardingScreen from '@/components/Onboarding/OnboardingScreen';
import { useRouter } from 'expo-router';
import React from 'react';

export default function OnboardingScreen2() {
  const router = useRouter();

  return (
    <OnboardingScreen
      imageSource={require('@/assets/images/onboarding-2.png')}
      title={'Find Bike Care Around Your Location'}
      subtitle={
        'Just turn on your location and you will find the nearest bike care you wish.'
      }
      onNext={() => router.push('/onboarding3')}
       onSkip={() => router.replace('/login')}
      totalSteps={3}
      currentStep={1}
    />
  );
}
