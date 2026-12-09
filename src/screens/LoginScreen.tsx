
import React, {useRef, useState} from 'react';
import {Eye, EyeOff} from 'lucide-react-native';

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

import {SafeAreaView} from 'react-native-safe-area-context';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

type LoginScreenProps = {
  onLoginSuccess: () => void;
};

const LoginScreen = ({onLoginSuccess}: LoginScreenProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const passwordInputRef =
    useRef<React.ElementRef<typeof TextInput>>(null);

  const handleLogin = () => {
    Keyboard.dismiss();
    onLoginSuccess();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}>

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
              Your gateway to the business and economic world in the emirate
              of Abu Dhabi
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
                placeholderTextColor={COLORS.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                blurOnSubmit={false}
                onSubmitEditing={() =>
                  passwordInputRef.current?.focus()
                }
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputWrapper}>
              <Text style={styles.floatingLabel}>Password</Text>

              <TextInput
                ref={passwordInputRef}
                style={styles.passwordInput}
                placeholder="Password"
                placeholderTextColor={COLORS.textSecondary}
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
                activeOpacity={0.7}>
                {showPassword ? (
                  <EyeOff size={23} color={COLORS.textSecondary} />
                ) : (
                  <Eye size={23} color={COLORS.textSecondary} />
                )}
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              activeOpacity={0.8}>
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
    paddingHorizontal: SPACING.xxl,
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
    marginBottom: SPACING.sm + 2,
  },

  logo: {
    width: '100%',
    height: '100%',
  },

  applicationTitle: {
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    color: '#EF727D',
    textAlign: 'center',
    marginTop: SPACING.xs,
    lineHeight: 23,
  },

  // Welcome Section
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 55,
  },

  welcomeTitle: {
    fontSize: TYPOGRAPHY.fontSize.heading + 6,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md + 6,
  },

  welcomeDescription: {
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontWeight: TYPOGRAPHY.fontWeight.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 23,
    paddingHorizontal: SPACING.xs,
  },

  // Login Form
  formContainer: {
    width: '100%',
  },

  inputWrapper: {
    height: 76,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    marginTop: SPACING.lg + 4,
    marginBottom: SPACING.xl + 4,
    justifyContent: 'center',
    position: 'relative',
  },

  floatingLabel: {
    position: 'absolute',
    top: -12,
    left: 25,
    paddingHorizontal: SPACING.sm + 2,
    backgroundColor: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.label,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontWeight: TYPOGRAPHY.fontWeight.regular,
    color: COLORS.textSecondary,
    zIndex: 1,
  },

  input: {
    height: '100%',
    paddingHorizontal: 25,
    fontSize: TYPOGRAPHY.fontSize.body + 3,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    color: COLORS.textPrimary,
  },

  passwordInput: {
    height: '100%',
    paddingHorizontal: 25,
    paddingRight: 65,
    fontSize: TYPOGRAPHY.fontSize.body + 3,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    color: COLORS.textPrimary,
  },

  eyeButton: {
    position: 'absolute',
    right: 20,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xs + 1,
  },

  // Login Button
  loginButton: {
    height: 58,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.xxl + 6,
  },

  loginButtonText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.title,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
});

export default LoginScreen;
