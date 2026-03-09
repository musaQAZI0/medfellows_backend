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

const BottomNavigation = () => {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = [
    {
      id: 'home',
      label: 'Home',
      iconActive: require('../assets/images/navbar_icon/navbar_home.png'),
      iconInactive: require('./assets/snack-icon.png'),
    },
    {
      id: 'exam',
      label: 'Exam',
      iconActive: require('./assets/snack-icon.png'),
      iconInactive: require('./assets/snack-icon.png'),
    },
    {
      id: 'training',
      label: 'Training',
      iconActive: require('./assets/snack-icon.png'),
      iconInactive: require('./assets/snack-icon.png'),
    },
    {
      id: 'user',
      label: 'User',
      iconActive: require('./assets/snack-icon.png'),
      iconInactive: require('./assets/snack-icon.png'),
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.id)}
            >
              <Image
                source={isActive ? tab.iconActive : tab.iconInactive}
                style={styles.tabIcon}
              />
              <Text
                style={[
                  styles.tabLabel,
                  isActive && styles.activeLabel,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
};



const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    height: hp('9%'),
    paddingBottom: hp('1%'),
    paddingTop: hp('1%'),
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    position: 'relative',
  },
  tabIcon: {
    width: wp('7%'),
    height: wp('7%'),
    resizeMode: 'contain',
    marginBottom: hp('0.5%'),
  },
  tabLabel: {
    fontSize: wp('3.4%'),
    color: '#646669',
    fontWeight: '400',
  },
  activeLabel: {
    color: '#5A63AB',
  },
});

export default BottomNavigation;