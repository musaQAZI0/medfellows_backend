import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { STRINGS } from '../../utils/strings'; //
import * as session from '../../utils/session';
import { apiPaths } from '../../api/apiPath';
import authRequestMultipart from '../../api/authRequestMultipart';
import { printLog, showAlert } from '../../utils/utility';
import Loader from '../../components/Loader';
import ImagePicker from 'react-native-image-crop-picker';

const EditProfileScreen = ({ navigation }) => {
  const [viewMode, setViewMode] = useState('display');
  const [editingField, setEditingField] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [userInfo, setUserInfo] = useState(null);
  const [profileImageUri, setProfileImageUri] = useState('');

  // Profile Data States
  const [fullName, setFullName] = useState('');
  const [medicalSchool, setMedicalSchool] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState(STRINGS.GENDER_MALE); //
  const [examPrep, setExamPrep] = useState('');

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      setUserInfo(data || null);
      setFullName(data?.fullname || data?.fullName || data?.name || '');
      setEmail(data?.email || data?.email_address || '');
      setPhone(data?.phone || data?.mobile_number || '');
    });
  }, []);

  // Mapowanie opcji płci na zlokalizowane stringi
  const genderOptions = [
    STRINGS.GENDER_MALE,
    STRINGS.GENDER_FEMALE,
    STRINGS.GENDER_NOT_SPECIFY
  ];

  const handleSave = async () => {
    if (!userInfo?.id) {
      showAlert(false, 'Missing user info');
      return;
    }

    setIsRefreshing(true);
    try {
      const profileFile = profileImageUri
        ? { uri: profileImageUri, type: 'image/jpg', name: Date.now() + 'img.jpg' }
        : null;

      const data = new FormData();
      data.append('userId', userInfo.id);
      data.append('fullname', fullName);
      data.append('mobile_number', phone);
      data.append('email_address', email);
      data.append('profilePic', profileFile);

      printLog('editProfileAPIRequest---->', data, true);
      const response = await authRequestMultipart(apiPaths.PROFILE_UPDATE, data, true, false);

      if (response?.status === 1) {
        showAlert(true, response?.message || STRINGS.SAVED_STATUS);
        session.setPrefData(session.SESSION_NAME.USER_INFO, response.result, () => {});
        setUserInfo(response.result);

        setViewMode('saved');
        setEditingField(null);
        setTimeout(() => setViewMode('display'), 2000);
      } else {
        showAlert(false, response?.message || 'Update failed');
      }
    } catch (e) {
      showAlert(false, e?.message || 'Update error');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleInputChange = (setter, value) => {
    setter(value);
    if (viewMode !== 'editing') setViewMode('editing');
  };

  const handleImageAction = async (source) => {
    try {
      if (source === 'Gallery') {
        const image = await ImagePicker.openPicker({ mediaType: 'photo', cropping: false });
        if (image?.path) setProfileImageUri(image.path);
      } else if (source === 'Camera') {
        const image = await ImagePicker.openCamera({ cropping: false });
        if (image?.path) setProfileImageUri(image.path);
      }
    } catch (e) {
      // User cancelled or permission denied; ignore.
    } finally {
      setIsPopupVisible(false);
    }
  };

  const EditableRow = ({ label, value, setter, fieldKey, keyboardType = "default", lastItem = false }) => {
    const isCurrentEditing = editingField === fieldKey;
    const isGenderField = fieldKey === 'gender';

    return (
      <View style={[styles.optionItem, lastItem && { borderBottomWidth: 0 }]}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>{label}</Text>
          {!isCurrentEditing ? (
            <TouchableOpacity
              style={styles.valueRow}
              onPress={() => setEditingField(fieldKey)}
            >
              <Text style={styles.valueText}>{value}</Text>
              <Image source={require('../../assets/myprofile-icons/right_arrow.png')} style={styles.rightArrow} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => setEditingField(null)}>
               <Image source={require('../../assets/myprofile-icons/ic_arrow_up.png')} style={styles.rightArrow} />
            </TouchableOpacity>
          )}
        </View>

        {isCurrentEditing && (
          isGenderField ? (
            <View style={styles.genderOptionsRow}>
              {genderOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={[styles.genderButton, value === option && styles.genderButtonActive]}
                  onPress={() => handleInputChange(setter, option)}
                >
                  <Text style={[styles.genderButtonText, value === option && styles.genderButtonTextActive]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <TextInput
              style={styles.activeInput}
              value={value}
              onChangeText={(txt) => handleInputChange(setter, txt)}
              autoFocus
              keyboardType={keyboardType}
              autoCapitalize={fieldKey === 'email' ? 'none' : 'words'}
            />
          )
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainContainer}>

        <View style={styles.header}>
          <TouchableOpacity style={styles.backBox} onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/images/ic_back_arrow_white.png')} style={styles.backIcon} />
          </TouchableOpacity>

          <View style={styles.headerTextContainer}>
             <Text style={styles.headerTitle}>{STRINGS.EDIT_PROFILE_TITLE}</Text>
          </View>

          <View style={styles.rightHeaderAction}>
            {(viewMode === 'editing' || editingField !== null) && (
              <TouchableOpacity style={styles.saveCheckBtn} onPress={handleSave}>
                <Image source={require('../../assets/myprofile-icons/ic_check_white.png')} style={styles.checkIcon} />
              </TouchableOpacity>
            )}
            {viewMode === 'saved' && (
              <View style={styles.savedToastContainer}>
                 <Text style={styles.savedText}>{STRINGS.SAVED_STATUS}</Text>
              </View>
            )}
          </View>
        </View>

        <Loader isVisible={isRefreshing} />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.profileSection}>
            <View style={styles.imageWrapper}>
              <Image
                source={profileImageUri ? { uri: profileImageUri } : require('../../assets/myprofile-icons/person.png')}
                style={styles.profileImage}
              />
              <TouchableOpacity
                style={styles.editIconContainer}
                onPress={() => setIsPopupVisible(true)}
              >
                 <Image source={require('../../assets/myprofile-icons/ic_edit_pen.png')} style={styles.penIcon} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.optionsContainer}>
            <EditableRow label={STRINGS.FULL_NAME_LABEL} value={fullName} setter={setFullName} fieldKey="name" />
            <EditableRow label={STRINGS.MEDICAL_SCHOOL_LABEL} value={medicalSchool} setter={setMedicalSchool} fieldKey="school" lastItem={true} />
          </View>

          <Text style={styles.sectionHeader}>{STRINGS.PERSONAL_INFO_SECTION}</Text>

          <View style={styles.optionsContainer}>
            <EditableRow label={STRINGS.EMAIL_LABEL_EDIT} value={email} setter={setEmail} fieldKey="email" keyboardType="email-address" />
            <EditableRow label={STRINGS.PHONE_LABEL} value={phone} setter={setPhone} fieldKey="phone" keyboardType="phone-pad" />
            <EditableRow label={STRINGS.GENDER_LABEL} value={gender} setter={setGender} fieldKey="gender" />
            <EditableRow label={STRINGS.EXAM_PREP_LABEL} value={examPrep} setter={setExamPrep} fieldKey="exam" lastItem={true} />
          </View>
        </ScrollView>

        <Modal
          visible={isPopupVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsPopupVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setIsPopupVisible(false)}
          >
            <View style={styles.popupContainer}>
              <View style={styles.popupTopSection}>
                <View style={styles.popupImgWrapper}>
                  <Image source={require('../../assets/myprofile-icons/person.png')} style={styles.popupProfileImg} />
                </View>
              </View>

              <TouchableOpacity style={styles.popupButton} onPress={() => handleImageAction('Gallery')}>
                <Text style={styles.popupButtonText}>{STRINGS.PICK_GALLERY}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.popupButton} onPress={() => handleImageAction('Camera')}>
                <Text style={styles.popupButtonText}>{STRINGS.PICK_CAMERA}</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

// Styles remain the same...
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F9FD' },
  mainContainer: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5B61B9',
    paddingHorizontal: wp('6%'),
    paddingTop: hp('2.5%'),
    paddingBottom: hp('2.5%')
  },
  backBox: {
    width: wp('9%'),
    height: wp('9%'),
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: wp('2%'),
    justifyContent: 'center',
    alignItems: 'center'
  },
  backIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#fff', resizeMode: 'contain' },
  headerTextContainer: { flex: 1, marginLeft: wp('4%') },
  headerTitle: { fontSize: wp('5%'), fontWeight: '700', color: '#fff' },
  rightHeaderAction: { width: wp('12%'), alignItems: 'flex-end' },
  scrollContent: { paddingHorizontal: wp('6%'), paddingTop: hp('3%'), paddingBottom: hp('4%') },
  profileSection: { alignItems: 'center', marginBottom: hp('4%') },
  imageWrapper: { width: wp('30%'), height: wp('30%') },
  profileImage: { width: '100%', height: '100%', borderRadius: wp('15%') },
  editIconContainer: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#fff', width: wp('8%'), height: wp('8%'), borderRadius: wp('4%'), justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', elevation: 2 },
  penIcon: { width: wp('4%'), height: wp('4%'), tintColor: '#5B61B9' },
  optionsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: wp('4%'),
    paddingHorizontal: wp('2%'),
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 1,
  },
  optionItem: { paddingVertical: hp('2.2%'), paddingHorizontal: wp('4%'), borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: wp('3.8%'), color: '#6B7280', fontWeight: '500' },
  valueRow: { flexDirection: 'row', alignItems: 'center' },
  valueText: { fontSize: wp('3.8%'), color: '#111827', fontWeight: '700', marginRight: wp('2%') },
  rightArrow: { width: wp('3.5%'), height: wp('3.5%'), tintColor: '#D1D5DB', resizeMode: 'contain' },
  sectionHeader: { fontSize: wp('4.2%'), fontWeight: '800', color: '#111827', marginTop: hp('3%'), marginBottom: hp('1.5%') },
  activeInput: { backgroundColor: '#F9FAFB', borderRadius: wp('2.5%'), paddingHorizontal: wp('4%'), paddingVertical: hp('1.2%'), marginTop: hp('1.5%'), fontSize: wp('3.8%'), color: '#111827', borderWidth: 1, borderColor: '#EEF0FF', fontWeight: '600' },
  genderOptionsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: hp('1.5%'), gap: wp('2%') },
  genderButton: { paddingVertical: hp('1%'), paddingHorizontal: wp('4%'), borderRadius: wp('2%'), backgroundColor: '#EEF0FF', borderWidth: 1, borderColor: '#EEF0FF', marginBottom: hp('1%') },
  genderButtonActive: { backgroundColor: '#5B61B9', borderColor: '#5B61B9' },
  genderButtonText: { fontSize: wp('3.6%'), color: '#5B61B9', fontWeight: '600' },
  genderButtonTextActive: { color: '#FFFFFF' },
  saveCheckBtn: { width: wp('9%'), height: wp('9%'), backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  checkIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#fff' },
  savedToastContainer: { flexDirection: 'row', alignItems: 'center' },
  savedText: { fontSize: wp('3.5%'), color: '#fff', fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  popupContainer: { backgroundColor: '#fff', width: wp('80%'), borderRadius: wp('5%'), padding: wp('6%'), alignItems: 'center' },
  popupTopSection: { marginBottom: hp('2%') },
  popupImgWrapper: { width: wp('25%'), height: wp('25%'), borderRadius: wp('12.5%'), overflow: 'hidden', borderWidth: 2, borderColor: '#F3F4F6' },
  popupProfileImg: { width: '100%', height: '100%' },
  popupButton: { width: '100%', paddingVertical: hp('2%'), backgroundColor: '#5B61B9', borderRadius: wp('3%'), marginTop: hp('1.5%'), alignItems: 'center' },
  popupButtonText: { color: '#fff', fontSize: wp('4%'), fontWeight: '600' },
});

export default EditProfileScreen;
