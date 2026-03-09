import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { STACK } from '../utils/constants';
import { STRINGS } from '../utils/strings';

const OnboardingScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Mapping data based on MedFellows Flow
  const ONBOARDING_DATA = [
    {
      titleFirst: STRINGS.ONBOARDING_TITLE_1_PART1,
      titleSecond: STRINGS.ONBOARDING_TITLE_1_PART2,
      subText: STRINGS.ONBOARDING_SUB_1,
      image: require('../assets/onboarding-vectors/onboarding1.png'),
    },
    {
      titleFirst: STRINGS.ONBOARDING_TITLE_2_PART1,
      titleSecond: STRINGS.ONBOARDING_TITLE_2_PART2,
      subText: STRINGS.ONBOARDING_SUB_2,
      image: require('../assets/onboarding-vectors/onboarding2.png'),
    },
    {
      titleFirst: STRINGS.ONBOARDING_TITLE_3_PART1,
      titleSecond: STRINGS.ONBOARDING_TITLE_3_PART2,
      subText: STRINGS.ONBOARDING_SUB_3,
      image: require('../assets/onboarding-vectors/onboarding3.png'),
    },
  ];

  const handleNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Transition to Feature Showcase after Onboarding
      navigation.replace(STACK.FEATURE_SCREEN_1);
    }
  };

  const handleSkip = () => {
    // Skip directly to Features
    navigation.replace(STACK.FEATURE_SCREEN_1);
  };

  const currentData = ONBOARDING_DATA[currentIndex];

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
        <Text style={styles.skipText}>{STRINGS.SKIP}</Text>
      </TouchableOpacity>

      <View style={styles.centerContent}>
        <Image
          source={currentData.image}
          style={styles.mainImage}
          resizeMode="contain"
        />

        <Text style={styles.heading}>
          <Text style={styles.blueText}>{currentData.titleFirst}</Text>
          {" "}
          <Text style={styles.blackText}>{currentData.titleSecond}</Text>
        </Text>

        <Text style={styles.subText}>{currentData.subText}</Text>
      </View>

      <View style={styles.bottomRow}>
        {/* Pagination Dots */}
        <View style={styles.dotsContainer}>
          {ONBOARDING_DATA.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentIndex ? styles.activeDot : styles.inactiveDot
              ]}
            />
          ))}
        </View>

        <TouchableOpacity onPress={handleNext} activeOpacity={0.8}>
           <View style={styles.arrowButtonContainer}>
             <Image
                source={require('../assets/onboarding-vectors/ic_next_arrow_onboarding.png')}
                style={styles.arrowIconStyle}
                resizeMode="contain"
             />
           </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  skipBtn: { position: 'absolute', top: hp('2%'), right: wp('5%'), zIndex: 10, padding: 10 },
  skipText: { fontSize: hp('1.8%'), color: '#6B7280', fontWeight: '500' },
  centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: wp('8%') },
  mainImage: { width: wp('80%'), height: hp('30%'), marginBottom: hp('6%') },
  heading: { textAlign: 'center', fontSize: hp('3%'), fontWeight: '700', marginBottom: hp('2%'), lineHeight: hp('4%') },
  blueText: { color: '#5B61B9' }, // Primary Brand Purple
  blackText: { color: '#111827' },
  subText: { fontSize: hp('2%'), color: '#6B7280', textAlign: 'center', fontWeight: '400', lineHeight: hp('3%') },
  bottomRow: { position: 'absolute', bottom: hp('6%'), left: wp('8%'), right: wp('8%'), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dotsContainer: { flexDirection: 'row', alignItems: 'center' },
  dot: { height: wp('1.8%'), borderRadius: wp('1%'), marginRight: wp('1.5%') },
  inactiveDot: { width: wp('1.8%'), backgroundColor: '#E5E7EB' },
  activeDot: { backgroundColor: '#5B61B9', width: wp('6%') },
  arrowButtonContainer: { backgroundColor: '#5B61B9', width: wp('12%'), height: wp('12%'), borderRadius: wp('3%'), justifyContent: 'center', alignItems: 'center', elevation: 2 },
//  arrowIconStyle: { width: wp('5%'), height: wp('5%'), tintColor: '#FFFFFF' },
});

export default OnboardingScreen;