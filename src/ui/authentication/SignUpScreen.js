import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, SafeAreaView, ScrollView, Platform } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// MedFellows Utilities
import { STRINGS } from '../../utils/strings';
import { STACK, constants } from '../../utils/constants';
import { getPlatform, getLoginType, printLog, showAlert } from '../../utils/utility';
import * as session from '../../utils/session';

// API
import { apiPaths } from '../../api/apiPath';
import authRequestMultipart from '../../api/authRequestMultipart';

// Components
import Loader from '../../components/Loader';

const SignUpScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeMarketing, setAgreeMarketing] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Custom Scrollbar States
  const [indicatorPointer, setIndicatorPointer] = useState(0);
  const [wholeHeight, setWholeHeight] = useState(1);
  const [visibleHeight, setVisibleHeight] = useState(0);

  const handleScroll = (event) => {
    const { contentOffset, layoutMeasurement, contentSize } = event.nativeEvent;
    const position = (contentOffset.y / contentSize.height) * layoutMeasurement.height;
    setIndicatorPointer(position);
  };

  const validate = async () => {
    if (fullName.trim().length === 0) {
      showAlert(false, "Wpisz imię i nazwisko");
      return false;
    }
    if (mobileNumber.trim().length === 0) {
      showAlert(false, "Wpisz numer telefonu");
      return false;
    }
    if (mobileNumber.trim().length < constants.mobileNumMinLength) {
      showAlert(false, "Wpisz poprawny numer telefonu");
      return false;
    }
    if (email.trim().length === 0 || !/\S+@\S+\.\S+/.test(email)) {
      showAlert(false, "Proszę wpisać poprawny e-mail");
      return false;
    }
    if (password.trim().length === 0) {
      showAlert(false, "Proszę wpisać hasło");
      return false;
    }
    if (password !== confirmPassword) {
      showAlert(false, "Hasła nie są identyczne");
      return false;
    }
    if (!agreeTerms) {
      showAlert(false, "Musisz zaakceptować regulamin");
      return false;
    }
    return true;
  };

  const resetTo = (routeName) => {
    const parent = typeof navigation?.getParent === 'function' ? navigation.getParent() : null;
    const action = { index: 0, routes: [{ name: routeName }] };
    if (parent && typeof parent.reset === 'function') parent.reset(action);
    else if (typeof navigation?.reset === 'function') navigation.reset(action);
    else navigation.navigate(routeName);
  };

  const persistUser = async (userInfo) => {
    return new Promise((resolve) => {
      session.setPrefData(session.SESSION_NAME.USER_INFO, userInfo, () => resolve(true));
    });
  };

  const handleSignUp = async () => {
    if (!(await validate())) return;

    setIsRefreshing(true);
    try {
      const data = new FormData();
      data.append('fullname', fullName);
      data.append('mobile_number', mobileNumber);
      data.append('email_address', email);
      data.append('password', password);
      data.append('appType', getPlatform());
      data.append('deviceToken', constants.firebaseToken);
      data.append('loginType', getLoginType(constants.app));
      data.append('socialId', '');
      data.append('deviceDetails', '');
      data.append('profilepicture', '');
      data.append('isTerms', agreeTerms);
      data.append('isMarketingConsent', agreeMarketing);

      const response = await authRequestMultipart(apiPaths.REGISTER, data, true, false);
      if (response?.status === 1) {
        if (response?.result?.isActive === 0) {
          showAlert(false, response?.message ?? 'Account inactive');
          return;
        }
        await persistUser(response.result);
        showAlert(true, response?.message ?? 'Account created');
        resetTo(STACK.NOTIFICATION_ACCESS_SCREEN);
      } else {
        showAlert(false, response?.message ?? 'Signup failed');
      }
    } catch (e) {
      showAlert(false, e?.message ?? 'Signup error');
    } finally {
      setIsRefreshing(false);
    }
  };

  const googleLogin = async () => {
    console.log("Google Signup Button Pressed");
    // navigation.navigate(STACK.NOTIFICATION_ACCESS_SCREEN); // Uncomment to test flow via social
  };

  const appleLogin = async () => {
    console.log("Apple Signup Button Pressed");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Loader isVisible={isRefreshing} />
      <View style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          onContentSizeChange={(w, h) => setWholeHeight(h)}
          onLayout={(e) => setVisibleHeight(e.nativeEvent.layout.height)}
        >
          <Text style={styles.title}>{STRINGS.CREATE_ACCOUNT}</Text>
          <Text style={styles.subtitle}>{STRINGS.SIGNUP_SUBTITLE}</Text>

          <View style={styles.tabContainer}>
            <TouchableOpacity style={styles.tabButton} onPress={() => navigation.navigate(STACK.LOGIN_SCREEN)}>
              <Text style={styles.tabText}>{STRINGS.LOGIN_TAB}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.tabButton, styles.activeTab]}>
              <Text style={[styles.tabText, styles.activeTabText]}>{STRINGS.SIGNUP_TAB}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>{STRINGS.EMAIL_LABEL}</Text>
          <TextInput style={styles.input} placeholder={STRINGS.EMAIL_PLACEHOLDER} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

          <Text style={styles.label}>{STRINGS.FULL_NAME_LABEL ?? 'Full name'}</Text>
          <TextInput
            style={styles.input}
            placeholder={STRINGS.FULL_NAME_LABEL ?? 'Full name'}
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />

          <Text style={styles.label}>{STRINGS.PHONE_LABEL ?? 'Phone'}</Text>
          <TextInput
            style={styles.input}
            placeholder={STRINGS.PHONE_LABEL ?? 'Phone'}
            value={mobileNumber}
            onChangeText={setMobileNumber}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>{STRINGS.PASSWORD_LABEL}</Text>
          <View style={styles.passwordContainer}>
            <TextInput style={styles.passwordInput} placeholder={STRINGS.PASSWORD_PLACEHOLDER} secureTextEntry={!showPassword} value={password} onChangeText={setPassword} />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Image source={showPassword ? require('../../assets/images/ic_eye.png') : require('../../assets/images/ic_eye_close.png')} style={styles.eyeIcon} />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>{STRINGS.CONFIRM_PASSWORD_LABEL}</Text>
          <View style={styles.passwordContainer}>
            <TextInput style={styles.passwordInput} placeholder={STRINGS.CONFIRM_PASSWORD_PLACEHOLDER} secureTextEntry={!showConfirmPassword} value={confirmPassword} onChangeText={setConfirmPassword} />
            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
              <Image source={showConfirmPassword ? require('../../assets/images/ic_eye.png') : require('../../assets/images/ic_eye_close.png')} style={styles.eyeIcon} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.rememberRow} onPress={() => setAgreeTerms(!agreeTerms)}>
            <View style={[styles.checkbox, agreeTerms && styles.checkboxChecked]}>{agreeTerms && <Text style={styles.checkmark}>✓</Text>}</View>
            <Text style={styles.rememberText}>{STRINGS.AGREE_TERMS}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.rememberRow} onPress={() => setAgreeMarketing(!agreeMarketing)}>
            <View style={[styles.checkbox, agreeMarketing && styles.checkboxChecked]}>{agreeMarketing && <Text style={styles.checkmark}>âœ“</Text>}</View>
            <Text style={styles.rememberText}>{STRINGS.MARKETING_CONSENT ?? 'Marketing consent (optional)'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginButton} onPress={handleSignUp}>
            <Text style={styles.loginButtonText}>{STRINGS.CREATE_ACCOUNT}</Text>
          </TouchableOpacity>

          <View style={styles.dividerContainer}>
            <View style={styles.line} /><Text style={styles.dividerText}>{STRINGS.OR_SIGNUP_WITH}</Text><View style={styles.line} />
          </View>

          <TouchableOpacity style={styles.socialButton} onPress={googleLogin}>
            <Image source={require('../../assets/images/img_google.png')} style={styles.socialIcon} />
            <Text style={styles.socialText}>{STRINGS.GOOGLE_CONTINUE}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialButton} onPress={appleLogin}>
            <Image source={require('../../assets/images/ic_apple.png')} style={styles.socialIcon} />
            <Text style={styles.socialText}>{STRINGS.APPLE_CONTINUE}</Text>
          </TouchableOpacity>
        </ScrollView>

        <View style={styles.indicatorTrack}>
          <View style={[styles.indicatorThumb, { top: indicatorPointer, height: (visibleHeight / wholeHeight) * visibleHeight }]} />
        </View>
      </View>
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
  rememberRow: { flexDirection: 'row', alignItems: 'center', marginTop: hp('2.5%') },
  checkbox: { width: wp('5%'), height: wp('5%'), borderWidth: 1.5, borderColor: '#D1D5DB', borderRadius: wp('1.2%'), marginRight: wp('2.5%'), justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  checkboxChecked: { backgroundColor: '#5B61B9', borderColor: '#5B61B9' },
  checkmark: { color: '#fff', fontSize: wp('3%'), fontWeight: 'bold' },
  rememberText: { fontSize: wp('3.6%'), color: '#374151' },
  loginButton: { backgroundColor: '#5B61B9', paddingVertical: hp('2%'), borderRadius: wp('3%'), alignItems: 'center', marginTop: hp('4%'), elevation: 2 },
  loginButtonText: { color: '#fff', fontSize: wp('4.2%'), fontWeight: '700' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: hp('4%') },
  line: { flex: 1, height: 1, backgroundColor: '#F3F4F6' },
  dividerText: { marginHorizontal: wp('4%'), fontSize: wp('3.4%'), color: '#9CA3AF' },
  socialButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E5E7EB', paddingVertical: hp('1.8%'), borderRadius: wp('3%'), marginBottom: hp('2%') },
  socialIcon: { width: wp('5.5%'), height: wp('5.5%'), marginRight: wp('3.5%') },
  socialText: { fontSize: wp('4%'), fontWeight: '600', color: '#374151' },
  indicatorTrack: { position: 'absolute', right: 3, top: hp('2%'), bottom: hp('2%'), width: 6, backgroundColor: '#F3F4F6', borderRadius: 10 },
  indicatorThumb: { width: 8, backgroundColor: '#2E2E38', borderRadius: 20, right: -1 },
});

export default SignUpScreen;
