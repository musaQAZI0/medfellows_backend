import React, { useState, useRef, useEffect } from 'react';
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
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { STACK } from '../../utils/constants';
import { showAlert } from '../../utils/utility';
// Strings import
import { STRINGS } from '../../utils/strings';

const VerificationCodeScreen = ({ navigation }) => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  const handleChangeText = (text, index) => {
    const numericText = text.replace(/[^0-9]/g, '');
    const char = numericText.slice(-1);

    const newCode = [...code];
    newCode[index] = char;
    setCode(newCode);

    if (char !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = ({ nativeEvent }, index) => {
    if (nativeEvent.key === 'Backspace') {
      const newCode = [...code];

      if (code[index] !== '') {
        newCode[index] = '';
        setCode(newCode);
      } else if (index > 0) {
        newCode[index - 1] = '';
        setCode(newCode);
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleVerify = () => {
      const enteredCode = code.join('');

      if (enteredCode.length === 0) {
        showAlert(false, STRINGS.ERROR_ENTER_CODE); // Dynamic Alert
        return;
      }

      if (enteredCode.length < 6) {
        showAlert(false, STRINGS.ERROR_CODE_LENGTH); // Dynamic Alert
        return;
      }

      console.log("Verifying code:", enteredCode);
      navigation.navigate(STACK.CREATE_NEW_PASSWORD_SCREEN);
    };

  useEffect(() => {
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 500);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          <View style={styles.headerRow}>
            <TouchableOpacity style={styles.backContainer} onPress={() => navigation.goBack()}>
              <View style={styles.backBox}>
                <Image source={require('../../assets/images/ic_back_arrow_white.png')} style={styles.backIcon} />
              </View>
            </TouchableOpacity>
            <Text style={styles.title}>{STRINGS.VERIFY_CODE_TITLE}</Text>
            <View style={{ width: wp('9%') }} />
          </View>

          <Text style={styles.subtitle}>{STRINGS.VERIFY_CODE_SUBTITLE}</Text>

          <View style={styles.otpOuterContainer}>
            <View style={styles.otpContainer}>
                {code.map((digit, index) => (
                <TextInput
                    key={index}
                    ref={(ref) => (inputRefs.current[index] = ref)}
                    style={[styles.otpInput, digit !== '' && styles.otpInputFilled]}
                    value={digit}
                    onChangeText={(text) => handleChangeText(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    textAlign="center"
                    autoComplete="one-time-code"
                    selectionColor="#5B61B9"
                />
                ))}
            </View>
          </View>

          <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyButtonText}>{STRINGS.VERIFY_BUTTON}</Text>
          </TouchableOpacity>

          <View style={styles.resendRow}>
            <Text style={styles.resendText}>{STRINGS.DIDNT_GET_CODE}</Text>
            <TouchableOpacity><Text style={styles.resendLink}>{STRINGS.RESEND_CODE}</Text></TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingHorizontal: wp('6%'), paddingTop: hp('2%'), alignItems: 'center' },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: hp('4%'), marginTop: hp('2%'), width: '100%' },
  backBox: { width: wp('9%'), height: wp('9%'), backgroundColor: '#2E2E38', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: wp('4%'), height: wp('4%'), tintColor: '#fff', resizeMode: 'contain' },
  title: { fontSize: wp('5.2%'), fontWeight: '700', color: '#111827', textAlign: 'center', flex: 1 },
  subtitle: { fontSize: wp('3.6%'), color: '#6B7280', textAlign: 'center', marginBottom: hp('4%'), lineHeight: hp('2.6%') },
  otpOuterContainer: { backgroundColor: '#F9FAFB', padding: wp('4%'), borderRadius: wp('4%'), width: '100%', marginBottom: hp('4%') },
  otpContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  otpInput: { width: wp('11%'), height: wp('13%'), backgroundColor: '#fff', borderRadius: wp('2.5%'), fontSize: wp('5.5%'), fontWeight: '700', color: '#111827', borderWidth: 1, borderColor: '#E5E7EB', padding: 0 },
  otpInputFilled: { borderColor: '#5B61B9', elevation: 1 },
  verifyButton: { backgroundColor: '#5B61B9', paddingVertical: hp('1.6%'), borderRadius: wp('3%'), width: '100%', alignItems: 'center', marginBottom: hp('2%') },
  verifyButtonText: { color: '#fff', fontSize: wp('4.2%'), fontWeight: '700' },
  resendRow: { flexDirection: 'row', marginTop: hp('1%') },
  resendText: { color: '#6B7280', fontSize: wp('3.6%') },
  resendLink: { color: '#5B61B9', fontSize: wp('3.6%'), fontWeight: '700', textDecorationLine: 'underline' }
});

export default VerificationCodeScreen;