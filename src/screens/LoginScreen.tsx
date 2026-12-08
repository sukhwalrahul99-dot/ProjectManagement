import React, { useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react-native';

import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import COLORS from '../theme/colors';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Password input reference for keyboard navigation
  const passwordInputRef = useRef<React.ElementRef<typeof TextInput>>(null);

  const handleLogin = () => {
    Keyboard.dismiss();

    // API integration will be added later.
    console.log('Email:', email);
    console.log('Login button pressed');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          {/* Department Branding */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Image
                source={require('../assets/images/department-logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.applicationTitle}>
              Mobile Application for Project
              {'\n'}
              Management 360
            </Text>
          </View>
          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeTitle}>Welcome</Text>

            <Text style={styles.welcomeDescription}>
              Your gateway to the business and economic world in the emirate of
              Abu Dhabi
            </Text>
          </View>

          {/* Login Form */}
          <View style={styles.formContainer}>
            {/* Email Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.floatingLabel}>Email Id</Text>

              <TextInput
                style={styles.input}
                placeholder="Email Id"
                placeholderTextColor="#777777"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() => passwordInputRef.current?.focus()}
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.floatingLabel}>Password</Text>

              <TextInput
                ref={passwordInputRef}
                style={styles.passwordInput}
                placeholder="Password"
                placeholderTextColor="#777777"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />

              {/* Show / Hide Password */}
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
                activeOpacity={0.7}
              >
                {showPassword ? (
                  <EyeOff size={23} color="#777777" />
                ) : (
                  <Eye size={23} color="#777777" />
                )}
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  container: {
    flex: 1,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 35,
    paddingBottom: 40,
  },

  // Department Branding
header: {
  alignItems: 'center',
  marginBottom: 55,
},

logoContainer: {
  width: '100%',
  height: 135,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 10,
},

logo: {
  width: '100%',
  height: '100%',
},

  departmentTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 0.5,
  },

  applicationTitle: {
  fontSize: 16,
  color: '#EF727D',
  textAlign: 'center',
  marginTop: 4,
  lineHeight: 23,
},

  // Welcome Section
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 55,
  },

  welcomeTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 18,
  },

  welcomeDescription: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 23,
    paddingHorizontal: 5,
  },

  // Login Form
  formContainer: {
    width: '100%',
  },

  inputWrapper: {
    height: 76,
    borderWidth: 1.5,
    borderColor: '#C8C8C8',
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 24,
    justifyContent: 'center',
    position: 'relative',
  },

  floatingLabel: {
    position: 'absolute',
    top: -12,
    left: 25,
    paddingHorizontal: 10,
    backgroundColor: COLORS.white,
    fontSize: 14,
    color: '#999999',
    zIndex: 1,
  },

  input: {
    height: '100%',
    paddingHorizontal: 25,
    fontSize: 19,
    color: COLORS.textPrimary,
  },

  passwordInput: {
    height: '100%',
    paddingHorizontal: 25,
    paddingRight: 65,
    fontSize: 19,
    color: COLORS.textPrimary,
  },

  eyeButton: {
    position: 'absolute',
    right: 20,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },

  eyeText: {
    fontSize: 25,
    color: '#777777',
  },

  // Login Button
  loginButton: {
    height: 58,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },

  loginButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
  },
});

export default LoginScreen;

 