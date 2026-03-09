import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

// MedFellows Utilities & Strings
import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings'; //
import * as session from '../../utils/session';
import AppContext from '../../utils/AppContext';
import { showAlert } from '../../utils/utility';
import { apiPaths } from '../../api/apiPath';
import authRequest from '../../api/authRequest';
import Loader from '../../components/Loader';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { ensureGoogleSigninConfigured } from '../../utils/googleSignin';

const MyProfileScreen = ({ navigation }) => {
  const { resetContext } = useContext(AppContext);
  const [userInfo, setUserInfo] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      setUserInfo(data || null);
    });
  }, []);

  const displayName = useMemo(() => {
    return (
      userInfo?.fullname ||
      userInfo?.fullName ||
      userInfo?.name ||
      ''
    );
  }, [userInfo]);

  const displayEmail = useMemo(() => {
    return userInfo?.email || userInfo?.email_address || '';
  }, [userInfo]);

  const resetToAuth = () => {
    resetContext?.();
    navigation.reset({ index: 0, routes: [{ name: STACK.AUTH_STACK }] });
  };

  const logout = async () => {
    setIsRefreshing(true);
    try {
      // Important: clearing AsyncStorage alone is not enough for Google sign-in.
      // If we don't sign out from Google, next login may reuse the previous account silently.
      try {
        ensureGoogleSigninConfigured();
        const isSignedIn = await GoogleSignin.isSignedIn();
        if (isSignedIn) {
          // revokeAccess forces the account chooser more reliably on next sign-in
          await GoogleSignin.revokeAccess().catch(() => null);
          await GoogleSignin.signOut().catch(() => null);
        } else {
          await GoogleSignin.signOut().catch(() => null);
        }
      } catch (_e) {
        // Ignore Google sign-out failures; still log out locally.
      }

      await session.removeAllData();
      resetToAuth();
    } finally {
      setIsRefreshing(false);
    }
  };

  const deleteAccount = async () => {
    if (!userInfo?.id) {
      showAlert(false, 'Missing user id');
      return;
    }

    Alert.alert(
      STRINGS.PROFILE_TITLE || 'Profile',
      STRINGS.DELETE_ACCOUNT_CONFIRM || 'Are you sure you want to delete your account?',
      [
        { text: STRINGS.CANCEL || 'Cancel', style: 'cancel' },
        {
          text: STRINGS.DELETE || 'Delete',
          style: 'destructive',
          onPress: async () => {
            setIsRefreshing(true);
            try {
              const res = await authRequest(apiPaths.DELETE_USER, { userId: userInfo.id }, true, false);
              showAlert(true, res?.message || 'Account deleted');
              await session.removeAllData();
              resetToAuth();
            } catch (e) {
              showAlert(false, e?.message || 'Delete failed');
            } finally {
              setIsRefreshing(false);
            }
          },
        },
      ],
    );
  };

  // Etykiety zlokalizowane w tablicy
  const profileOptions = [
    { icon: require('../../assets/myprofile-icons/progress.png'), label: STRINGS.PROFILE_PROGRESS, screen: STACK.PROGRESS_SCREEN },
    { icon: require('../../assets/myprofile-icons/bookmark.png'), label: STRINGS.PROFILE_BOOKMARKS, screen: STACK.BOOKMARKS_SCREEN },
    { icon: require('../../assets/myprofile-icons/edit.png'), label: STRINGS.PROFILE_EDIT, screen: STACK.EDIT_PROFILE_SCREEN },
    { icon: require('../../assets/myprofile-icons/settings.png'), label: STRINGS.PROFILE_SETTINGS_APP, screen: null },
    { icon: require('../../assets/myprofile-icons/exam.png'), label: STRINGS.PROFILE_SETTINGS_EXAM, screen: null },
    { icon: require('../../assets/myprofile-icons/help_icon.png'), label: STRINGS.PROFILE_HELP, screen: null },
    { icon: require('../../assets/myprofile-icons/logout.png'), label: STRINGS.DELETE_ACCOUNT || 'Delete account', isDelete: true },
    { icon: require('../../assets/myprofile-icons/logout.png'), label: STRINGS.PROFILE_LOGOUT, isLogout: true },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Loader isVisible={isRefreshing} />
      <View style={styles.mainWrapper}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header Section */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{STRINGS.PROFILE_TITLE}</Text>
            <View style={{ width: wp('8%') }} />
          </View>

          {/* Profile Section */}
          <View style={styles.profileSection}>
            <View style={styles.imageContainer}>
              <Image
                source={require('../../assets/myprofile-icons/person.png')}
                style={styles.profileImage}
              />
            </View>
            <Text style={styles.profileName}>{displayName}</Text>
            <Text style={styles.profileEmail}>{displayEmail}</Text>
          </View>

          {/* Options List */}
          <View style={styles.optionsContainer}>
            {profileOptions.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionItem,
                  index === profileOptions.length - 1 && { borderBottomWidth: 0 }
                ]}
                onPress={() => {
                  if (item.isLogout) {
                    logout();
                  } else if (item.isDelete) {
                    deleteAccount();
                  } else if (item.screen) {
                    navigation.navigate(item.screen);
                  }
                }}
              >
                <Image
                  source={item.icon}
                  style={[styles.optionIcon, (item.isLogout || item.isDelete) && styles.logoutIcon]}
                />
                <Text style={[styles.optionLabel, (item.isLogout || item.isDelete) && styles.logoutLabel]}>
                  {item.label}
                </Text>
                <Image
                  source={require('../../assets/myprofile-icons/right_arrow.png')}
                  style={styles.rightArrow}
                />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  mainWrapper: { flex: 1 },
  scrollContent: {
    paddingHorizontal: wp('6%'),
    paddingTop: hp('2%'),
    paddingBottom: hp('14%')
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp('3%'),
    marginTop: hp('1%')
  },
  headerTitle: { fontSize: wp('4.8%'), fontWeight: '700', color: '#111827' },
  profileSection: { alignItems: 'center', marginBottom: hp('4%') },
  imageContainer: {
    width: wp('26%'),
    height: wp('26%'),
    borderRadius: wp('13%'),
    overflow: 'hidden',
    marginBottom: hp('1.2%'),
    borderWidth: 1,
    borderColor: '#F3F4F6'
  },
  profileImage: { width: '100%', height: '100%' },
  profileName: { fontSize: wp('4.8%'), fontWeight: '700', color: '#111827', marginBottom: hp('0.3%') },
  profileEmail: { fontSize: wp('3.4%'), color: '#6B7280', fontWeight: '400' },
  optionsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: wp('3.5%'),
    paddingHorizontal: wp('2%'),
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 2,
    marginTop: hp('1%'),
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('2.5%'),
    paddingHorizontal: wp('3%'),
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  optionIcon: {
    width: wp('5%'),
    height: wp('5%'),
    marginRight: wp('4%'),
    tintColor: '#5B61B9',
    resizeMode: 'contain'
  },
  logoutIcon: { tintColor: '#EF4444' },
  optionLabel: {
    flex: 1,
    fontSize: wp('3.6%'),
    color: '#374151',
    fontWeight: '500'
  },
  logoutLabel: { color: '#EF4444' },
  rightArrow: {
    width: wp('3.2%'),
    height: wp('3.2%'),
    tintColor: '#D1D5DB',
    resizeMode: 'contain'
  },
});

export default MyProfileScreen;
