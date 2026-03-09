import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { STACK } from '../../utils/constants';
// Strings import karein
import { STRINGS } from '../../utils/strings';
import { showAlert } from '../../utils/utility';

// API
import { apiPaths } from '../../api/apiPath';
import authRequest from '../../api/authRequest';

const ForgotPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const validateEmail = (text) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsValidEmail(emailRegex.test(text) || text === '');
  };

  const handleSendLink = async () => {
    if (!email || !isValidEmail) {
      setIsValidEmail(false);
      return;
    }

    setIsRefreshing(true);
    try {
      const postBody = { email_address: email };
      const response = await authRequest(apiPaths.FORGOT_PASSWORD, postBody, true, false);
      if (response?.status === 1) {
        showAlert(true, response?.message ?? STRINGS.SEND_RESET_LINK);
        // Existing backend flow is email-based; return to login after success.
        setTimeout(() => navigation.goBack(), 250);
      } else {
        showAlert(false, response?.message ?? STRINGS.FORGOT_PASS_ERROR);
      }
    } catch (e) {
      showAlert(false, e?.message ?? STRINGS.FORGOT_PASS_ERROR);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {isRefreshing ? (
          <View style={{ paddingHorizontal: wp('6%'), paddingTop: hp('2%') }}>
            <Text style={{ color: '#6B7280' }}>{STRINGS.LOADING ?? 'Loading...'}</Text>
          </View>
        ) : null}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={styles.backContainer}
              onPress={() => navigation.goBack()}
            >
              <View style={styles.backBox}>
                <Image
                  source={require('../../assets/images/ic_back_arrow_white.png')}
                  style={styles.backIcon}
                />
              </View>
            </TouchableOpacity>

            {/* Dynamic Title */}
            <Text style={styles.title}>{STRINGS.FORGOT_PASS_TITLE}</Text>

            <View style={{ width: wp('9%') }} />
          </View>

          <View style={styles.inputContainer}>
            {/* Label from shared strings */}
            <Text style={styles.label}>{STRINGS.EMAIL_LABEL}</Text>
            <TextInput
              style={[
                styles.input,
                !isValidEmail && email !== '' && styles.inputError,
              ]}
              placeholder={STRINGS.FORGOT_PASS_EMAIL_PLACEHOLDER}
              placeholderTextColor="#AAAAAA"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={validateEmail}
            />
            {!isValidEmail && (
              <Text style={styles.errorText}>{STRINGS.FORGOT_PASS_ERROR}</Text>
            )}
          </View>

          <TouchableOpacity
            style={styles.sendButton}
            onPress={handleSendLink}
          >
            <Text style={styles.sendButtonText}>{STRINGS.SEND_RESET_LINK}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingHorizontal: wp('6%'), paddingTop: hp('2%') },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: hp('4%'), marginTop: hp('2%') },
  backBox: { width: wp('9%'), height: wp('9%'), backgroundColor: '#2E2E38', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: wp('4%'), height: wp('4%'), tintColor: '#fff', resizeMode: 'contain' },
  title: { fontSize: wp('5%'), fontWeight: '700', color: '#111827', textAlign: 'center', flex: 1 },
  inputContainer: { marginBottom: hp('3%') },
  label: { fontSize: wp('3.8%'), fontWeight: '600', color: '#374151', marginBottom: hp('1%') },
  input: { backgroundColor: '#F9FAFB', paddingVertical: hp('1.4%'), paddingHorizontal: wp('4%'), borderRadius: wp('2.5%'), fontSize: wp('3.8%'), borderWidth: 1, borderColor: '#E5E7EB', color: '#000' },
  inputError: { borderColor: '#EF4444', backgroundColor: '#FEF2F2' },
  errorText: { color: '#EF4444', fontSize: wp('3%'), marginTop: hp('0.5%'), textAlign: 'left' },
  sendButton: { backgroundColor: '#5B61B9', paddingVertical: hp('1.6%'), borderRadius: wp('3%'), alignItems: 'center', marginTop: hp('1%'), elevation: 2 },
  sendButtonText: { color: '#fff', fontSize: wp('4.2%'), fontWeight: '700' },
});

export default ForgotPasswordScreen;
