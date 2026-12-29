
// import React, {useRef, useState} from 'react';
// import {Eye, EyeOff} from 'lucide-react-native';

// import {
//   View,
//   Text,
//   TextInput,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   Keyboard,
// } from 'react-native';

// import {SafeAreaView} from 'react-native-safe-area-context';

// import COLORS from '../theme/colors';
// import TYPOGRAPHY from '../theme/typography';
// import SPACING from '../theme/spacing';

// type LoginScreenProps = {
//   onLoginSuccess: () => void;
// };

// const LoginScreen = ({onLoginSuccess}: LoginScreenProps) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const passwordInputRef =
//     useRef<React.ElementRef<typeof TextInput>>(null);

//   const handleLogin = () => {
//     Keyboard.dismiss();
//     onLoginSuccess();
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <KeyboardAvoidingView
//         style={styles.container}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         keyboardVerticalOffset={0}>
//         <ScrollView
//           style={styles.scrollView}
//           contentContainerStyle={styles.scrollContent}
//           keyboardShouldPersistTaps="handled"
//           keyboardDismissMode="on-drag"
//           showsVerticalScrollIndicator={false}>

//           {/* Department Branding */}
//           <View style={styles.header}>
//             <View style={styles.logoContainer}>
//               <Image
//                 source={require('../assets/images/department-logo.png')}
//                 style={styles.logo}
//                 resizeMode="contain"
//               />
//             </View>

//             <Text style={styles.applicationTitle}>
//               Mobile Application for Project
//               {'\n'}
//               Management 360
//             </Text>
//           </View>

//           {/* Welcome Section */}
//           <View style={styles.welcomeSection}>
//             <Text style={styles.welcomeTitle}>Welcome</Text>

//             <Text style={styles.welcomeDescription}>
//               Your gateway to the business and economic world in the emirate
//               of Abu Dhabi
//             </Text>
//           </View>

//           {/* Login Form */}
//           <View style={styles.formContainer}>

//             {/* Email Input */}
//             <View style={styles.inputWrapper}>
//               <Text style={styles.floatingLabel}>Email Id</Text>

//               <TextInput
//                 style={styles.input}
//                 placeholder="Email Id"
//                 placeholderTextColor={COLORS.textSecondary}
//                 value={email}
//                 onChangeText={setEmail}
//                 keyboardType="email-address"
//                 autoCapitalize="none"
//                 autoCorrect={false}
//                 returnKeyType="next"
//                 blurOnSubmit={false}
//                 onSubmitEditing={() =>
//                   passwordInputRef.current?.focus()
//                 }
//               />
//             </View>

//             {/* Password Input */}
//             <View style={styles.inputWrapper}>
//               <Text style={styles.floatingLabel}>Password</Text>

//               <TextInput
//                 ref={passwordInputRef}
//                 style={styles.passwordInput}
//                 placeholder="Password"
//                 placeholderTextColor={COLORS.textSecondary}
//                 value={password}
//                 onChangeText={setPassword}
//                 secureTextEntry={!showPassword}
//                 autoCapitalize="none"
//                 autoCorrect={false}
//                 returnKeyType="done"
//                 onSubmitEditing={handleLogin}
//               />

//               {/* Show / Hide Password */}
//               <TouchableOpacity
//                 onPress={() => setShowPassword(!showPassword)}
//                 style={styles.eyeButton}
//                 activeOpacity={0.7}>
//                 {showPassword ? (
//                   <EyeOff size={23} color={COLORS.textSecondary} />
//                 ) : (
//                   <Eye size={23} color={COLORS.textSecondary} />
//                 )}
//               </TouchableOpacity>
//             </View>

//             {/* Login Button */}
//             <TouchableOpacity
//               style={styles.loginButton}
//               onPress={handleLogin}
//               activeOpacity={0.8}>
//               <Text style={styles.loginButtonText}>Login</Text>
//             </TouchableOpacity>

//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: COLORS.white,
//   },

//   container: {
//     flex: 1,
//   },

//   scrollView: {
//     flex: 1,
//   },

//   scrollContent: {
//     flexGrow: 1,
//     paddingHorizontal: SPACING.xxl,
//     paddingTop: 35,
//     paddingBottom: 40,
//   },

//   // Department Branding
//   header: {
//     alignItems: 'center',
//     marginBottom: 55,
//   },

//   logoContainer: {
//     width: '100%',
//     height: 135,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: SPACING.sm + 2,
//   },

//   logo: {
//     width: '100%',
//     height: '100%',
//   },

//   applicationTitle: {
//     fontSize: TYPOGRAPHY.fontSize.body,
//     fontFamily: TYPOGRAPHY.fontFamily.medium,
//     fontWeight: TYPOGRAPHY.fontWeight.medium,
//     color: '#EF727D',
//     textAlign: 'center',
//     marginTop: SPACING.xs,
//     lineHeight: 23,
//   },

//   // Welcome Section
//   welcomeSection: {
//     alignItems: 'center',
//     marginBottom: 55,
//   },

//   welcomeTitle: {
//     fontSize: TYPOGRAPHY.fontSize.heading + 6,
//     fontFamily: TYPOGRAPHY.fontFamily.bold,
//     fontWeight: TYPOGRAPHY.fontWeight.bold,
//     color: COLORS.textPrimary,
//     marginBottom: SPACING.md + 6,
//   },

//   welcomeDescription: {
//     fontSize: TYPOGRAPHY.fontSize.body,
//     fontFamily: TYPOGRAPHY.fontFamily.regular,
//     fontWeight: TYPOGRAPHY.fontWeight.regular,
//     color: COLORS.textSecondary,
//     textAlign: 'center',
//     lineHeight: 23,
//     paddingHorizontal: SPACING.xs,
//   },

//   // Login Form
//   formContainer: {
//     width: '100%',
//   },

//   inputWrapper: {
//     height: 76,
//     borderWidth: 1.5,
//     borderColor: COLORS.border,
//     borderRadius: 12,
//     marginTop: SPACING.lg + 4,
//     marginBottom: SPACING.xl + 4,
//     justifyContent: 'center',
//     position: 'relative',
//   },

//   floatingLabel: {
//     position: 'absolute',
//     top: -12,
//     left: 25,
//     paddingHorizontal: SPACING.sm + 2,
//     backgroundColor: COLORS.white,
//     fontSize: TYPOGRAPHY.fontSize.label,
//     fontFamily: TYPOGRAPHY.fontFamily.regular,
//     fontWeight: TYPOGRAPHY.fontWeight.regular,
//     color: COLORS.textSecondary,
//     zIndex: 1,
//   },

//   input: {
//     height: '100%',
//     paddingHorizontal: 25,
//     fontSize: TYPOGRAPHY.fontSize.body + 3,
//     fontFamily: TYPOGRAPHY.fontFamily.regular,
//     color: COLORS.textPrimary,
//   },

//   passwordInput: {
//     height: '100%',
//     paddingHorizontal: 25,
//     paddingRight: 65,
//     fontSize: TYPOGRAPHY.fontSize.body + 3,
//     fontFamily: TYPOGRAPHY.fontFamily.regular,
//     color: COLORS.textPrimary,
//   },

//   eyeButton: {
//     position: 'absolute',
//     right: 20,
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: SPACING.xs + 1,
//   },

//   // Login Button
//   loginButton: {
//     height: 58,
//     backgroundColor: COLORS.primary,
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: SPACING.xxl + 6,
//   },

//   loginButtonText: {
//     color: COLORS.white,
//     fontSize: TYPOGRAPHY.fontSize.title,
//     fontFamily: TYPOGRAPHY.fontFamily.bold,
//     fontWeight: TYPOGRAPHY.fontWeight.bold,
//   },
// });

// export default LoginScreen;





import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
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

import {Eye, EyeOff} from 'lucide-react-native';

import {
  GoogleSignin,
  isSuccessResponse,
} from '@react-native-google-signin/google-signin';

import {SafeAreaView} from 'react-native-safe-area-context';

import {authorize} from 'react-native-app-auth';

import COLORS from '../theme/colors';
import TYPOGRAPHY from '../theme/typography';
import SPACING from '../theme/spacing';

import {
  LoginManager,
  AccessToken,
  GraphRequest,
  GraphRequestManager,
} from 'react-native-fbsdk-next';

type LoginScreenProps = {
  onLoginSuccess: (name: string) => void;
};

const WEB_CLIENT_ID =
  '29171115367-1g1a3kd5pjejbjjpancu82035us9dau8.apps.googleusercontent.com';

// X Developer Console ka Client ID
const X_CLIENT_ID = 'TzVVUnlmRWlmaGpFbk1RWDJabWQ6MTpjaQ';

// X OAuth configuration
const X_AUTH_CONFIG = {
  clientId: X_CLIENT_ID,

  redirectUrl: 'com.mvpprojectmanagement://oauth',

scopes: ['tweet.read', 'users.read'],

  usePKCE: true,

  serviceConfiguration: {
    authorizationEndpoint: 'https://x.com/i/oauth2/authorize',
    tokenEndpoint: 'https://api.x.com/2/oauth2/token',
  },
};

const LoginScreen = ({onLoginSuccess}: LoginScreenProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const [googleLoading, setGoogleLoading] = useState(false);
  const [facebookLoading, setFacebookLoading] = useState(false);
  const [xLoading, setXLoading] = useState(false);

  const passwordInputRef =
    useRef<React.ElementRef<typeof TextInput>>(null);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: WEB_CLIENT_ID,
      offlineAccess: false,
    });
  }, []);

  // NORMAL LOGIN
  const handleLogin = () => {
    Keyboard.dismiss();

    if (!email.trim() || !password.trim()) {
      Alert.alert('Login', 'Please enter Email Id and Password.');
      return;
    }

    // Existing login flow preserved.
    // Connect your actual authentication API here.
    const userName = email.trim().split('@')[0] || 'User';

    onLoginSuccess(userName);
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      Keyboard.dismiss();
      setGoogleLoading(true);

      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const response = await GoogleSignin.signIn();

      if (isSuccessResponse(response)) {
        const user = response.data.user;
        const idToken = response.data.idToken;

        if (!idToken) {
          Alert.alert(
            'Google Sign-In',
            'Google ID token was not received.',
          );
          return;
        }

        console.log('Google User:', user);
        console.log('Google ID Token received successfully');

        const userName =
          user?.name ||
          user?.givenName ||
          user?.email ||
          'User';

        onLoginSuccess(userName);
      }
    } catch (error: any) {
      console.log('Google Sign-In Error:', error);

      Alert.alert(
        'Google Sign-In Failed',
        error?.message ||
          'Unable to sign in with Google. Please try again.',
      );
    } finally {
      setGoogleLoading(false);
    }
  };

  // FACEBOOK LOGIN
  const handleFacebookLogin = async () => {
    try {
      Keyboard.dismiss();
      setFacebookLoading(true);

      const result = await LoginManager.logInWithPermissions([
        'public_profile',
        'email',
      ]);

      if (result.isCancelled) {
        return;
      }

      const token = await AccessToken.getCurrentAccessToken();

      if (!token) {
        Alert.alert(
          'Facebook Login',
          'Facebook access token not received.',
        );
        return;
      }

      const request = new GraphRequest(
        '/me',
        {
          httpMethod: 'GET',
          parameters: {
            fields: {
              string: 'id,name,email',
            },
          },
        },
        (error, userInfo) => {
          setFacebookLoading(false);

          if (error) {
            console.log('Facebook Graph API Error:', error);

            Alert.alert(
              'Facebook Login Failed',
              String(error.message || 'Unable to get Facebook profile'),
            );
            return;
          }

          console.log('Facebook User:', userInfo);

          const user = userInfo as {
            name?: string;
            email?: string;
          };

          onLoginSuccess(
            user?.name || user?.email || 'Facebook User',
          );
        },
      );

      new GraphRequestManager().addRequest(request).start();
    } catch (error: any) {
      console.log('Facebook Login Error:', error);

      Alert.alert(
        'Facebook Login Failed',
        error?.message || 'Unable to login with Facebook.',
      );

      setFacebookLoading(false);
    }
  };

  // X LOGIN
  const handleXLogin = async () => {
    try {
      Keyboard.dismiss();
      setXLoading(true);

      // Open X authorization screen
      const authResult = await authorize(X_AUTH_CONFIG);

      if (!authResult.accessToken) {
        Alert.alert('X Login', 'X access token not received.');
        return;
      }

      // Get authenticated X user profile
      const response = await fetch(
        'https://api.x.com/2/users/me?user.fields=name,username',
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${authResult.accessToken}`,
            Accept: 'application/json',
          },
        },
      );

      const profile = await response.json();
      console.log('X API Status:', response.status);
console.log('X API Response:', JSON.stringify(profile, null, 2));

      if (!response.ok || !profile?.data) {
        console.log('X Profile Error:', profile);

        Alert.alert(
          'X Login Failed',
          profile?.detail || 'Unable to get X user profile.',
        );
        return;
      }

      console.log('X User:', profile.data);

      const userName =
        profile.data.name ||
        profile.data.username ||
        'X User';

      onLoginSuccess(userName);
    } catch (error: any) {
      console.log('X Login Error:', error);

      if (
        error?.code === 'authentication_canceled' ||
        error?.message?.toLowerCase()?.includes('cancel')
      ) {
        return;
      }

      Alert.alert(
        'X Login Failed',
        error?.message || 'Unable to login with X. Please try again.',
      );
    } finally {
      setXLoading(false);
    }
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

            {/* Google Login Button */}
            <TouchableOpacity
              style={styles.googleButton}
              onPress={handleGoogleLogin}
              disabled={googleLoading}
              activeOpacity={0.8}>
              <Text style={styles.googleButtonText}>
                {googleLoading
                  ? 'Please wait...'
                  : 'Continue with Google'}
              </Text>
            </TouchableOpacity>

            {/* Facebook Login Button */}
            <TouchableOpacity
              style={styles.facebookButton}
              onPress={handleFacebookLogin}
              disabled={facebookLoading}
              activeOpacity={0.8}>
              <Text style={styles.facebookButtonText}>
                {facebookLoading
                  ? 'Please wait...'
                  : 'Continue with Facebook'}
              </Text>
            </TouchableOpacity>

            {/* X Login Button */}
            <TouchableOpacity
              style={styles.xButton}
              onPress={handleXLogin}
              disabled={xLoading}
              activeOpacity={0.8}>
              <Text style={styles.xButtonText}>
                {xLoading
                  ? 'Please wait...'
                  : 'Continue with X'}
              </Text>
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

  // Google Button
  googleButton: {
    height: 58,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },

  googleButtonText: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },

  // Facebook Button
  facebookButton: {
    height: 58,
    backgroundColor: '#1877F2',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },

  facebookButtonText: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },

  // X Button
  xButton: {
    height: 58,
    backgroundColor: '#000000',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },

  xButtonText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.fontSize.body,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
  },
});

export default LoginScreen;
