import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// MedFellows Utilities
import { STRINGS } from '../../utils/strings';
import { STACK, constants } from '../../utils/constants';
import { getPlatform, getLoginType, printLog, showAlert } from '../../utils/utility';
import * as session from '../../utils/session';

// API
import { apiPaths } from '../../api/apiPath';
import authRequest from '../../api/authRequest';
import authRequestMultipart from '../../api/authRequestMultipart';

// Social
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import appleAuth from '@invertase/react-native-apple-authentication';
import { ensureGoogleSigninConfigured } from '../../utils/googleSignin';

// Components
import Loader from '../../components/Loader';
import CustomAlertDialog from '../../components/CustomAlertDialog';

const SignInScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Logic States: Alert Handling
  const [isAlertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  useEffect(() => {
    ensureGoogleSigninConfigured();
  }, []);

  const resetTo = (routeName) => {
    const parent = typeof navigation?.getParent === 'function' ? navigation.getParent() : null;
    const action = { index: 0, routes: [{ name: routeName }] };
    if (parent && typeof parent.reset === 'function') parent.reset(action);
    else if (typeof navigation?.reset === 'function') navigation.reset(action);
    else navigation.navigate(routeName);
  };

  const isValidate = async () => {
    if (email.trim().length === 0) {
      showAlert(false, STRINGS.EMAIL_PLACEHOLDER);
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      showAlert(false, STRINGS.EMAIL_PLACEHOLDER);
      return false;
    }
    if (password.trim().length === 0) {
      showAlert(false, STRINGS.PASSWORD_PLACEHOLDER);
      return false;
    }
    return true;
  };

  const persistAndEnterApp = async (userInfo) => {
    return new Promise((resolve) => {
      session.setPrefData(session.SESSION_NAME.USER_INFO, userInfo, () => resolve(true));
    });
  };

  const handleLogin = async () => {
    if (!(await isValidate())) return;

    setIsRefreshing(true);
    try {
      const postBody = {
        email_address: email,
        password: password,
        appType: getPlatform(),
        deviceToken: constants.firebaseToken,
        deviceDetails: '',
      };

      const response = await authRequest(apiPaths.LOGIN, postBody, true, false);
      if (response?.status === 1) {
        if (response?.result?.isActive === 0) {
          showAlert(false, response?.message ?? 'Account inactive');
          return;
        }
        await persistAndEnterApp(response.result);
        showAlert(true, response?.message ?? 'Login success');
        resetTo(STACK.HOME_SCREEN_NEW);
      } else {
        showAlert(false, response?.message ?? 'Login failed');
      }
    } catch (e) {
      showAlert(false, e?.message ?? 'Login error');
    } finally {
      setIsRefreshing(false);
    }
  };

  const socialRegisterOrLogin = async ({
    fullName,
    mobileNumber,
    emailAddress,
    photo,
    socialId,
    socialLoginType,
  }) => {
    setIsRefreshing(true);
    try {
      const data = new FormData();
      data.append('fullname', fullName ?? '');
      data.append('mobile_number', mobileNumber ?? '');
      data.append('email_address', emailAddress ?? '');
      data.append('password', '');
      data.append('appType', getPlatform());
      data.append('deviceToken', constants.firebaseToken);
      data.append('loginType', socialLoginType);
      data.append('socialId', socialId ?? '');
      data.append('deviceDetails', '');
      // Old frontend passed a URL string for social profile photos (non-App login types).
      data.append('profilepicture', photo ?? '');
      data.append('isTerms', true);
      data.append('isMarketingConsent', false);

      const response = await authRequestMultipart(apiPaths.REGISTER, data, true, false);
      if (response?.status === 1) {
        if (response?.result?.isActive === 0) {
          showAlert(false, response?.message ?? 'Account inactive');
          return;
        }
        await persistAndEnterApp(response.result);
        showAlert(true, response?.message ?? 'Login success');
        resetTo(STACK.HOME_SCREEN_NEW);
      } else {
        showAlert(false, response?.message ?? 'Social login failed');
      }
    } catch (e) {
      showAlert(false, e?.message ?? 'Social login error');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const loginType = getLoginType(constants.google);
      await socialRegisterOrLogin({
        fullName: userInfo?.user?.name ?? '',
        mobileNumber: '',
        emailAddress: userInfo?.user?.email ?? '',
        photo: userInfo?.user?.photo ?? '',
        socialId: userInfo?.user?.id ?? '',
        socialLoginType: loginType,
      });
    } catch (e) {
      if (e?.code === statusCodes.SIGN_IN_CANCELLED) return;
      showAlert(false, e?.message ?? 'Google login error');
    }
  };

  const handleAppleLogin = async () => {
    if (Platform.OS !== 'ios') return;
    try {
      const response = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      const fullName = [response?.fullName?.givenName, response?.fullName?.familyName]
        .filter(Boolean)
        .join(' ')
        .trim();

      const loginType = getLoginType(constants.apple);
      await socialRegisterOrLogin({
        fullName: fullName,
        mobileNumber: '',
        emailAddress: response?.email ?? '',
        photo: '',
        socialId: response?.user ?? '',
        socialLoginType: loginType,
      });
    } catch (e) {
      showAlert(false, e?.message ?? 'Apple login error');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Loader isVisible={isRefreshing} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>{STRINGS.WELCOME_BACK}</Text>
        <Text style={styles.subtitle}>{STRINGS.LOGIN_SUBTITLE}</Text>

        <View style={styles.tabContainer}>
          <TouchableOpacity style={[styles.tabButton, styles.activeTab]}>
            <Text style={[styles.tabText, styles.activeTabText]}>{STRINGS.LOGIN_TAB}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tabButton}
            onPress={() => navigation.navigate(STACK.REGISTER_SCREEN)}
          >
            <Text style={styles.tabText}>{STRINGS.SIGNUP_TAB}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>{STRINGS.EMAIL_LABEL}</Text>
        <TextInput
          style={styles.input}
          placeholder={STRINGS.EMAIL_PLACEHOLDER}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>{STRINGS.PASSWORD_LABEL}</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder={STRINGS.PASSWORD_PLACEHOLDER}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Image
              source={showPassword ? require('../../assets/images/ic_eye.png') : require('../../assets/images/ic_eye_close.png')}
              style={styles.eyeIcon}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={styles.rememberRow}
            onPress={() => setRememberMe(!rememberMe)}
            activeOpacity={0.8}
          >
            <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
              {rememberMe && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.rememberText}>{STRINGS.REMEMBER_ME}</Text>
          </TouchableOpacity>

          {/* Navigates to the new ForgotPasswordScreen */}
          <TouchableOpacity onPress={() => navigation.navigate(STACK.FORGOT_PASSWORD_SCREEN)}>
            <Text style={styles.forgotText}>{STRINGS.FORGOT_PASSWORD}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>{STRINGS.LOGIN_TAB}</Text>
        </TouchableOpacity>

        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>{STRINGS.CONTINUE_WITH}</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity style={styles.socialButton} onPress={handleGoogleLogin}>
          <Image source={require('../../assets/images/img_google.png')} style={styles.socialIcon} />
          <Text style={styles.socialText}>{STRINGS.GOOGLE_CONTINUE}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton} onPress={handleAppleLogin}>
          <Image source={require('../../assets/images/ic_apple.png')} style={styles.socialIcon} />
          <Text style={styles.socialText}>{STRINGS.APPLE_CONTINUE}</Text>
        </TouchableOpacity>

      </ScrollView>

      <CustomAlertDialog
        header="Notyfikacja"
        message={alertMessage}
        isVisible={isAlertVisible}
        onPress={() => setAlertVisible(false)}
        firstBtnText="OK"
        isShowSecondBtn={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingHorizontal: wp('5%'), paddingTop: hp('4%'), paddingBottom: hp('4%') },
  title: { fontSize: wp('6.4%'), fontWeight: '700', marginTop: hp('1%'), textAlign: 'center', color: '#111827' },
  subtitle: { fontSize: wp('3.8%'), color: '#6B7280', marginTop: hp('1%'), marginBottom: hp('3%'), textAlign: 'center' },
  tabContainer: { flexDirection: 'row', backgroundColor: '#F3F4F6', borderRadius: wp('3%'), marginBottom: hp('3%'), padding: wp('1%') },
  tabButton: { flex: 1, paddingVertical: hp('1.5%'), alignItems: 'center', borderRadius: wp('2.5%') },
  activeTab: { backgroundColor: '#2E2E38' },
  tabText: { fontSize: wp('3.8%'), color: '#6B7280', fontWeight: '600' },
  activeTabText: { color: '#fff' },
  label: { marginTop: hp('2%'), fontSize: wp('3.8%'), fontWeight: '600', color: '#374151' },
  input: { backgroundColor: '#F9FAFB', paddingVertical: hp('1.8%'), paddingHorizontal: wp('4%'), borderRadius: wp('2.5%'), marginTop: hp('1%'), fontSize: wp('3.8%'), borderWidth: 1, borderColor: '#E5E7EB' },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: wp('2.5%'), marginTop: hp('1%'), paddingHorizontal: wp('4%'), borderWidth: 1, borderColor: '#E5E7EB' },
  passwordInput: { flex: 1, paddingVertical: hp('1.8%'), fontSize: wp('3.8%') },
  eyeIcon: { width: wp('5.5%'), height: wp('5.5%'), tintColor: '#9CA3AF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: hp('2.5%') },
  rememberRow: { flexDirection: 'row', alignItems: 'center' },
  checkbox: { width: wp('5%'), height: wp('5%'), borderWidth: 1.5, borderColor: '#D1D5DB', borderRadius: wp('1.2%'), marginRight: wp('2.5%'), justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  checkboxChecked: { backgroundColor: '#5B61B9', borderColor: '#5B61B9' },
  checkmark: { color: '#fff', fontSize: wp('3%'), fontWeight: 'bold' },
  rememberText: { fontSize: wp('3.6%'), color: '#374151' },
  forgotText: { fontSize: wp('3.6%'), color: '#5B61B9', fontWeight: '600' },
  loginButton: { backgroundColor: '#5B61B9', paddingVertical: hp('2%'), borderRadius: wp('3%'), alignItems: 'center', marginTop: hp('4%'), elevation: 2 },
  loginButtonText: { color: '#fff', fontSize: wp('4.2%'), fontWeight: '700' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: hp('4%') },
  line: { flex: 1, height: 1, backgroundColor: '#F3F4F6' },
  dividerText: { marginHorizontal: wp('4%'), fontSize: wp('3.4%'), color: '#9CA3AF' },
  socialButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E5E7EB', paddingVertical: hp('1.8%'), borderRadius: wp('3%'), marginBottom: hp('2%') },
  socialIcon: { width: wp('5.5%'), height: wp('5.5%'), marginRight: wp('3.5%') },
  socialText: { fontSize: wp('4%'), fontWeight: '600', color: '#374151' },
});

export default SignInScreen;
