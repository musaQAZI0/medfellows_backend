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
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// MedFellows Utilities
import { STACK } from '../../utils/constants';
import { showAlert } from '../../utils/utility';
// Strings import
import { STRINGS } from '../../utils/strings'; //

const CreateNewPasswordScreen = ({ navigation }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSavePassword = () => {
    // Dynamic alerts
    if (newPassword.trim().length === 0 || confirmPassword.trim().length === 0) {
      showAlert(false, STRINGS.ERR_BOTH_FIELDS);
      return;
    }
    if (newPassword !== confirmPassword) {
      showAlert(false, STRINGS.ERR_NOT_MATCH);
      return;
    }
    if (newPassword.length < 6) {
      showAlert(false, STRINGS.ERR_TOO_SHORT);
      return;
    }

    console.log("Password Reset Success");
    showAlert(true, STRINGS.SUCCESS_PASS_CHANGE);
    navigation.navigate(STACK.LOGIN_SCREEN);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          <View style={styles.headerRow}>
            <TouchableOpacity style={styles.backContainer} onPress={() => navigation.goBack()}>
              <View style={styles.backBox}>
                <Image
                  source={require('../../assets/images/ic_back_arrow_white.png')}
                  style={styles.backIcon}
                />
              </View>
            </TouchableOpacity>

            <Text style={styles.title}>{STRINGS.NEW_PASS_TITLE}</Text>
            <View style={{ width: wp('9%') }} />
          </View>

          <Text style={styles.subtitle}>{STRINGS.NEW_PASS_SUBTITLE}</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>{STRINGS.NEW_PASS_LABEL}</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.input}
                placeholder={STRINGS.NEW_PASS_PLACEHOLDER}
                placeholderTextColor="#AAAAAA"
                secureTextEntry={!showNewPassword}
                value={newPassword}
                onChangeText={setNewPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowNewPassword(!showNewPassword)}>
                <Image
                  source={showNewPassword
                    ? require('../../assets/images/ic_eye.png')
                    : require('../../assets/images/ic_eye_close.png')}
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>{STRINGS.CONFIRM_PASS_LABEL}</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.input}
                placeholder={STRINGS.CONFIRM_PASS_PLACEHOLDER}
                placeholderTextColor="#AAAAAA"
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <Image
                  source={showConfirmPassword
                    ? require('../../assets/images/ic_eye.png')
                    : require('../../assets/images/ic_eye_close.png')}
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSavePassword}>
            <Text style={styles.saveButtonText}>{STRINGS.SAVE_PASS_BTN}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { paddingHorizontal: wp('6%'), paddingTop: hp('2%'), paddingBottom: hp('6%') },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: hp('4%'), marginTop: hp('2%') },
  backBox: { width: wp('9%'), height: wp('9%'), backgroundColor: '#2E2E38', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: wp('4%'), height: wp('4%'), tintColor: '#fff', resizeMode: 'contain' },
  title: { fontSize: wp('5.2%'), fontWeight: '700', color: '#111827', textAlign: 'center', flex: 1 },
  subtitle: { fontSize: wp('3.6%'), color: '#6B7280', textAlign: 'center', marginBottom: hp('4%'), lineHeight: hp('2.6%') },
  inputContainer: { marginBottom: hp('2%') },
  label: { fontSize: wp('3.8%'), fontWeight: '600', color: '#374151', marginBottom: hp('1%') },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: wp('2.5%'), paddingHorizontal: wp('4%'), borderWidth: 1, borderColor: '#E5E7EB' },
  input: { flex: 1, paddingVertical: hp('1.4%'), fontSize: wp('3.8%'), color: '#000' },
  eyeIcon: { width: wp('5.5%'), height: wp('5.5%'), tintColor: '#9CA3AF', resizeMode: 'contain' },
  saveButton: { backgroundColor: '#5B61B9', paddingVertical: hp('1.6%'), borderRadius: wp('3%'), alignItems: 'center', marginTop: hp('3%'), elevation: 2 },
  saveButtonText: { color: '#fff', fontSize: wp('4.2%'), fontWeight: '700' },
});

export default CreateNewPasswordScreen;