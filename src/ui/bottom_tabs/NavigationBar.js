import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation, useNavigationState } from '@react-navigation/native';

// MedFellows Constants & Strings
import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings'; //

const NavigationBar = () => {
  const navigation = useNavigation();

  const activeRouteName = useNavigationState((state) => {
    if (!state) return null;
    return state.routes[state.index]?.name;
  });

  const tabs = [
    {
      id: 'home',
      label: STRINGS.NAV_HOME, //
      routeName: STACK.HOME_SCREEN_NEW,
      iconActive: require('../../assets/navbar_icon/navbar_home_selected.png'),
      iconInactive: require('../../assets/navbar_icon/navbar_home.png'),
    },
    {
      id: 'exam',
      label: STRINGS.NAV_EXAM, //
      routeName: STACK.EXAM_SCREEN_NEW,
      iconActive: require('../../assets/navbar_icon/navbar_exam_selected.png'),
      iconInactive: require('../../assets/navbar_icon/navbar_exam.png'),
    },
    {
      id: 'training',
      label: STRINGS.NAV_TRAINING, //
      routeName: STACK.EXAM_CATEGORY_SCREEN,
      isActive: activeRouteName === STACK.EXAM_CATEGORY_SCREEN ||
                activeRouteName === STACK.SPECIFIC_EXAM_CATEGORY_SCREEN||
                activeRouteName === STACK.PRACTICE_SESSION_SCREEN ||
                activeRouteName === STACK.TOPICS_LIBRARY_SCREEN ||
                activeRouteName === STACK.QUESTION_OVERVIEW_SCREEN ||
                 activeRouteName === STACK.QUESTION_SCREEN_NEW,
      iconActive: require('../../assets/navbar_icon/navbar_training_selected.png'),
      iconInactive: require('../../assets/navbar_icon/navbar_training.png'),
    },
    {
      id: 'user',
      label: STRINGS.NAV_USER, //
      routeName: STACK.PROFILE_SCREEN,
      iconActive: require('../../assets/navbar_icon/navbar_user_selected.png'),
      iconInactive: require('../../assets/navbar_icon/navbar_user.png'),
    },
  ];

  const handlePress = (tab) => {
    if (tab.routeName) {
      navigation.navigate(tab.routeName);
    }
  };

  return (
    <View style={styles.navContainer}>
      {tabs.map((tab) => {
        const isTabActive = tab.isActive !== undefined ? tab.isActive : activeRouteName === tab.routeName;

        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabItem}
            activeOpacity={0.7}
            onPress={() => handlePress(tab)}
          >
            <Image
              source={isTabActive ? tab.iconActive : tab.iconInactive}
              style={styles.tabIcon}
            />
            <Text style={[styles.tabLabel, isTabActive && styles.activeLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    height: hp('8.5%'),
    paddingHorizontal: wp('5%'),
    paddingBottom: hp('1%'),
    paddingTop: hp('1%'),
    position: 'absolute',
    bottom: 0,
    width: '100%',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIcon: { width: wp('6%'), height: wp('6%'), resizeMode: 'contain', marginBottom: hp('0.3%') },
  tabLabel: { fontSize: wp('2.6%'), color: '#9CA3AF', fontWeight: '500' },
  activeLabel: { color: '#5B61B9', fontWeight: '700' } // Added active color for consistency
});

export default NavigationBar;
