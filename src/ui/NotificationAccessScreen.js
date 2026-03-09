import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  Platform,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { STACK } from '../utils/constants';

const PermissionScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainContainer}>
        {/* Content Section */}
        <View style={styles.contentSection}>
          <View style={styles.iconsRow}>
            {/* MedFellows Style Icon Containers */}
            <View style={styles.iconBox}>
              <Image
                source={require('../assets/images/notification_icon1.png')}
                style={styles.permissionIcon}
              />
            </View>
            <View style={[styles.iconBox, { marginLeft: wp('3%') }]}>
              <Image
                source={require('../assets/images/notification_icon2.png')}
                style={styles.permissionIcon}
              />
            </View>
          </View>

          <Text style={styles.title}>Notification and Storage Access</Text>
          <Text style={styles.description}>
            Enable notifications and storage access to stay updated and save progress
          </Text>

          <TouchableOpacity
            style={styles.allowButton}
            onPress={() => navigation.navigate(STACK.HOME_SCREEN_NEW)}
          >
            <Text style={styles.allowButtonText}>Allow access</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dontAllowButton}
            onPress={() => navigation.navigate(STACK.HOME_SCREEN_NEW)}
          >
            <Text style={styles.dontAllowText}>Don’t allow</Text>
          </TouchableOpacity>
        </View>

        {/* Info Section */}
        <View style={styles.whyContainer}>
          <Text style={styles.whyTitle}>Why we need:</Text>
          <Text style={styles.whyText}>
            We use these permissions to send study reminders, notify you about updates, and save your progress securely for offline access.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: wp('6%'),
    paddingBottom: hp('4%'),
  },
  contentSection: {
    flex: 1,
    alignItems: 'center',
    paddingTop: hp('10%'),
  },
  iconsRow: {
    flexDirection: 'row',
    marginBottom: hp('4%'),
  },
  iconBox: {
    width: wp('12%'),
    height: wp('12%'),
    backgroundColor: '#EEEFF7', // Light grey box background
    borderRadius: wp('2.5%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEEFF7',
  },
  permissionIcon: {
    width: wp('5.5%'),
    height: wp('5.5%'),
    tintColor: '#5B61B9', // Primary MedFellows Purple
  },
  title: {
    fontSize: wp('6%'),
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: hp('1.5%'),
  },
  description: {
    fontSize: wp('4%'),
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: hp('2.8%'),
    marginBottom: hp('5%'),
  },
  allowButton: {
    backgroundColor: '#5B61B9',
    paddingVertical: hp('1.6%'),
    borderRadius: wp('3%'),
    width: '100%',
    alignItems: 'center',
    marginBottom: hp('1.5%'),
    elevation: 2,
  },
  allowButtonText: {
    color: '#ffffff',
    fontSize: wp('4.2%'),
    fontWeight: '700',
  },
  dontAllowButton: {
    paddingVertical: hp('1.5%'),
  },
  dontAllowText: {
    color: '#6B7280',
    fontSize: wp('4%'),
    fontWeight: '500',
  },
  whyContainer: {
    backgroundColor: '#F3F4F6', // Matched grey footer box
    borderRadius: wp('4%'),
    padding: wp('5%'),
  },
  whyTitle: {
    fontSize: wp('4%'),
    fontWeight: '700',
    color: '#111827',
    marginBottom: hp('0.5%'),
  },
  whyText: {
    fontSize: wp('3.6%'),
    color: '#374151',
    lineHeight: hp('2.4%'),
  },
});

export default PermissionScreen;