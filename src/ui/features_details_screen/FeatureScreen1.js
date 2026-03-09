import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { STACK } from '../../utils/constants';
// Strings import karein
import { STRINGS } from '../../utils/strings';

const featureData = [
  {
    image: require('../../assets/feature-screen-vectors/feature_screen_1.png'),
    mainText: STRINGS.FEATURE_TITLE_1,
    subText: STRINGS.FEATURE_SUB_1,
  },
  {
    image: require('../../assets/feature-screen-vectors/feature_screen_2.png'),
    mainText: STRINGS.FEATURE_TITLE_2,
    subText: STRINGS.FEATURE_SUB_2,
  },
  {
    image: require('../../assets/feature-screen-vectors/feature_screen_3.png'),
    mainText: STRINGS.FEATURE_TITLE_3,
    subText: STRINGS.FEATURE_SUB_3,
  },
  {
    image: require('../../assets/feature-screen-vectors/feature_screen_4.png'),
    mainText: STRINGS.FEATURE_TITLE_4,
    subText: STRINGS.FEATURE_SUB_4,
  },
  {
    image: require('../../assets/feature-screen-vectors/feature_screen_5.png'),
    mainText: STRINGS.FEATURE_TITLE_5,
    subText: STRINGS.FEATURE_SUB_5,
  },
];

const FeaturesScreen = ({ navigation }) => {
  const [currentPage, setCurrentPage] = useState(0);

  const handleNext = () => {
    if (currentPage < featureData.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      navigation.replace(STACK.AUTH_STACK);
    }
  };

  const handleSkip = () => {
    navigation.replace(STACK.AUTH_STACK);
  };

  const { image, mainText, subText } = featureData[currentPage];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainContainer}>
        {/* Skip button logic updated with Strings */}
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>{STRINGS.FEATURE_SKIP}</Text>
        </TouchableOpacity>

        <View style={styles.centerContent}>
          <Image source={image} style={styles.bigImage} />

          <View style={styles.textContainer}>
            <Text style={styles.mainText}>{mainText}</Text>
            <Text style={styles.subText}>{subText}</Text>
          </View>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.paginationContainer}>
            {featureData.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === currentPage ? styles.activeDot : styles.inactiveDot,
                ]}
              />
            ))}
          </View>

          <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.8}>
            <View style={styles.iconBox}>
              <Image
                source={require('../../assets/onboarding-vectors/ic_next_arrow_onboarding.png')}
                style={styles.nextIcon}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  mainContainer: { flex: 1, paddingHorizontal: wp('8%'), paddingBottom: hp('5%') },
  skipButton: { alignSelf: 'flex-end', marginTop: hp('2%'), padding: wp('2%'), zIndex: 10 },
  skipText: { fontSize: wp('4%'), color: '#6B7280', fontWeight: '500' },
  centerContent: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: hp('-5%') },
  bigImage: { width: wp('100%'), height: hp('60%'), resizeMode: 'contain', marginBottom: hp('-7%') },
  textContainer: { width: '100%', alignItems: 'center', zIndex: 1 },
  mainText: { fontSize: wp('5.5%'), fontWeight: '700', color: '#111827', textAlign: 'center', marginBottom: hp('1.5%'), paddingHorizontal: wp('5%') },
  subText: { fontSize: wp('3.8%'), color: '#6B7280', textAlign: 'center', lineHeight: hp('2.8%'), paddingHorizontal: wp('5%') },
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
  paginationContainer: { flexDirection: 'row', alignItems: 'center' },
  dot: { height: wp('1.8%'), borderRadius: wp('1%'), marginRight: wp('1.5%') },
  inactiveDot: { width: wp('1.8%'), backgroundColor: '#E5E7EB' },
  activeDot: { width: wp('6%'), backgroundColor: '#5B61B9' },
  iconBox: { backgroundColor: '#5B61B9', width: wp('12%'), height: wp('12%'), borderRadius: wp('3%'), justifyContent: 'center', alignItems: 'center', elevation: 2 },
});

export default FeaturesScreen;