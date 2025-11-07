import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignupScreen = () => {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isSubmitDisabled = useMemo(() => {
    const isEmpty = !username.trim() || !email.trim() || !password || !confirmPassword;
    const passwordsMatch = password === confirmPassword;
    return isEmpty || !passwordsMatch;
  }, [confirmPassword, email, password, username]);

  const handleSignup = () => {
    if (isSubmitDisabled) {
      return;
    }

    // TODO: replace with auth flow once backend is hooked up
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <View style={styles.form}>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Username"
                placeholderTextColor="rgba(228, 230, 226, 0.7)"
                value={username}
                onChangeText={setUsername}
                style={styles.input}
                autoCapitalize="none"
                returnKeyType="next"
              />
              <MaterialCommunityIcons name="account" size={20} color="#B7B9B3" />
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Email Address"
                placeholderTextColor="rgba(228, 230, 226, 0.7)"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                returnKeyType="next"
              />
              <MaterialIcons name="email" size={20} color="#B7B9B3" />
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Create Password"
                placeholderTextColor="rgba(228, 230, 226, 0.7)"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
                style={styles.input}
                returnKeyType="next"
              />
              <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#B7B9B3"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Confirm Password"
                placeholderTextColor="rgba(228, 230, 226, 0.7)"
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                style={styles.input}
                returnKeyType="done"
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword((prev) => !prev)}>
                <Ionicons
                  name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#B7B9B3"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.signupButton, isSubmitDisabled && styles.signupButtonDisabled]}
              activeOpacity={0.9}
              onPress={handleSignup}
              disabled={isSubmitDisabled}
            >
            
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>or Sign Up with</Text>
              <View style={styles.divider} />
            </View>

            <View style={styles.socialRow}>
              <TouchableOpacity style={styles.socialButton} activeOpacity={0.85}>
                <Ionicons name="logo-google" size={20} color="#E4E6E2" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton} activeOpacity={0.85}>
                <Ionicons name="logo-facebook" size={20} color="#E4E6E2" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton} activeOpacity={0.85}>
                <Ionicons name="logo-apple" size={20} color="#E4E6E2" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity onPress={() => router.push('/login')} style={styles.footerLinkButton}>
              <Text style={styles.footerText}>
                Already have an account?
              <Text style={styles.footerLink}> Log In</Text>
              </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#0C0F07',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 80,
    backgroundColor: '#0C0F07',
  },
  form: {
    gap: 20,
  },
  inputContainer: {
    height: 58,
    borderRadius: 30,
    paddingHorizontal: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    marginRight: 12,
    color: '#F5F6F3',
    fontSize: 18,
    fontWeight: '400',
  },
  signupButton: {
    height: 58,
    borderRadius: 29,
    backgroundColor: '#C2FF1A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C2FF1A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 4,
  },
  signupButtonDisabled: {
    backgroundColor: 'rgba(194, 255, 26, 0.4)',
    shadowOpacity: 0.1,
  },
  signupButtonText: {
    color: '#0C0F07',
    fontSize: 18,
    fontWeight: '600',
  },
  signupButtonTextDisabled: {
    color: 'rgba(12, 15, 7, 0.6)',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  divider: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  dividerText: {
    marginTop: 10,
    color: 'rgba(245, 246, 243, 0.6)',
    fontSize: 18,
    letterSpacing: 0.2,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
  },
  socialButton: {
    marginTop: 10,
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  footerLinkButton: {
    marginTop: 40,
    alignSelf: 'center',
  },
  footerText: {
    fontSize: 18,
    color: 'rgba(245, 246, 243, 0.7)',
  },
  footerLink: {
    color: '#C2FF1A',
    fontWeight: '400',
  },
});


