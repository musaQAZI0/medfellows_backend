import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import * as session from '../../utils/session';
import { STACK } from '../../utils/constants';

const SubscriptionScreen = () => {
  const navigation = useNavigation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  const features = [
    'Lifetime access',
    'Offline mode for uninterrupted study',
    'Unlimited mock exams and training',
    'Smart analytics with weak topic insights',
    'Retake wrong questions only',
    'Priority updates and new questions',
    'Study reminders and notifications'
  ];

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      setUserInfo(data);
    });
  }, []);

  const handleSubscribe = async (planId = 1) => {
    try {
      setIsProcessing(true);

      const userId = userInfo?.id;
      if (!userId) {
        Alert.alert('Error', 'Please login first');
        return;
      }

      const response = await authRequest(
        apiPaths.PURCHASE_PLAN,
        {
          customer_id: userId,
          plan_id: planId,
        },
        true,
        false
      );

      if (response?.status === 1) {
        Alert.alert(
          'Success',
          'Premium subscription activated!',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate(STACK.HOME_SCREEN_NEW)
            }
          ]
        );
      } else {
        Alert.alert('Error', response?.message || 'Subscription failed');
      }
    } catch (error) {
      console.error('Error subscribing:', error);
      Alert.alert('Error', 'Failed to process subscription');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/premiumscreens-icons/premium_bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Translucent status bar to allow gradient to reach the top */}
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <SafeAreaView style={styles.safeArea}>
        {/* Header Section: Logo and Close Button */}
        <View style={styles.header}>
          <Image
            source={require('../../assets/premiumscreens-icons/premium_logo.png')}
            style={styles.logo}
          />
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
            style={styles.closeBtn}
          >
            <Image
              source={require('../../assets/premiumscreens-icons/premium_close.png')}
              style={styles.closeIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Title and Pricing Section */}
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>Study Without Limits</Text>
          <Text style={styles.priceSubtext}>• One time payment - $14.99</Text>
        </View>

        {/* Feature Checklist Section */}
        <View style={styles.featuresContainer}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <View style={styles.checkIconContainer}>
                <Image
                  source={require('../../assets/premiumscreens-icons/check_white.png')}
                  style={styles.checkImage}
                />
              </View>
              <Text style={styles.featureLabel}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* Action Button Section */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.subscribeBtn, isProcessing && styles.subscribeBtnDisabled]}
            activeOpacity={0.9}
            onPress={() => handleSubscribe(1)}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <ActivityIndicator size="small" color="#000000" />
            ) : (
              <Text style={styles.subscribeBtnText}>Subscribe Now</Text>
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,

  },
  safeArea: {
    flex: 1,
    paddingHorizontal: wp('7%'),
    paddingTop: hp('5%'),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('5%'),
  },
  logo: {
    width: wp('10%'),
    height: wp('10%'),
    resizeMode: 'contain',
  },
  closeBtn: {
    padding: wp('2%'),
  },
  closeIcon: {
    width: wp('7%'),
    height: wp('7%'),
    resizeMode: 'contain',
  },
  titleContainer: {
    marginTop: hp('5%'),
    marginBottom: hp('4%'),
  },
  titleText: {
    fontSize: wp('8%'),
    fontWeight: 'bold', // Strong bold as seen in design
    color: '#FFFFFF',
    lineHeight: wp('12%'),
  },
  priceSubtext: {
    fontSize: wp('3.5%'),
    color: '#FFFFFF',
    marginTop: hp('1%'),
    opacity: 0.9,
  },
  featuresContainer: {
    flex: 1,
    paddingLeft: hp('1%'),
    paddingTop: hp('6%'),
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  checkIconContainer: {
    width: wp('6%'),
    height: wp('6%'),
    marginRight: wp('4%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkImage: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  featureLabel: {
    fontSize: wp('4%'),
    color: '#FFFFFF',
    fontWeight: '400',
  },
  footer: {
    paddingBottom: hp('5%'),
  },
  subscribeBtn: {
    backgroundColor: '#FFFFFF',
    height: hp('6%'),
    borderRadius: wp('2%'),
    justifyContent: 'center',
    alignItems: 'center',
    // Shadow for the white button
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  subscribeBtnText: {
    color: '#000000',
    fontSize: wp('5%'),
    fontWeight: '400',
  },
  subscribeBtnDisabled: {
    opacity: 0.6,
  },
});

export default SubscriptionScreen;