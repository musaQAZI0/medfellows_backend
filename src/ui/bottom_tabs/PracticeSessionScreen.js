import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings'; //

const PracticeSessionScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data zlokalizowany dynamicznie
  const allSessions = [
    { id: 1, title: `${STRINGS.SPRING} 2025`, description: `${STRINGS.SESSION_DESC_PART} ${STRINGS.SPRING.toLowerCase()} 2025`, type: 'spring' },
    { id: 2, title: `${STRINGS.FALL} 2025`, description: `${STRINGS.SESSION_DESC_PART} ${STRINGS.FALL.toLowerCase()} 2025`, type: 'fall' },
    { id: 3, title: `${STRINGS.SPRING} 2024`, description: `${STRINGS.SESSION_DESC_PART} ${STRINGS.SPRING.toLowerCase()} 2024`, type: 'spring' },
    { id: 4, title: `${STRINGS.FALL} 2024`, description: `${STRINGS.SESSION_DESC_PART} ${STRINGS.FALL.toLowerCase()} 2024`, type: 'fall' },
  ];

  const filteredSessions = allSessions.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSessionPress = (session) => {
    navigation.navigate(STACK.QUESTION_OVERVIEW_SCREEN, { selectedSession: session });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#5B61B9" />
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBox} onPress={() => navigation.goBack()}>
            <Image source={require('../../assets/images/ic_back_arrow_white.png')} style={styles.backIcon} />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>{STRINGS.ARCHIVE_TITLE}</Text>
            <Text style={styles.subtitle}>{STRINGS.ARCHIVE_SUBTITLE}</Text>
          </View>
        </View>

        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Image source={require('../../assets/images/ic_search_new.png')} style={styles.searchIcon} />
            <TextInput
              style={styles.input}
              placeholder={STRINGS.SEARCH_SESSION}
              placeholderTextColor="#7C81C9"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {filteredSessions.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.sessionRow}
              activeOpacity={0.6}
              onPress={() => handleSessionPress(item)}
            >
              <View style={styles.iconBox}>
                <Image
                  source={item.type === 'spring'
                    ? require('../../assets/images/spring.png')
                    : require('../../assets/images/fall.png')
                  }
                  style={styles.typeIcon}
                />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.sessionTitle}>{item.title}</Text>
                <Text style={styles.sessionSub}>{item.description}</Text>
              </View>

              <View style={styles.arrowContainer}>
                <Image
                  source={require('../../assets/myprofile-icons/right_arrow.png')}
                  style={styles.arrowIcon}
                />
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#5B61B9' },
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#5B61B9', paddingTop: hp('1.5%'), paddingBottom: hp('3%'), paddingHorizontal: wp('6%') },
  backBox: { width: wp('9%'), height: wp('9%'), backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#fff', resizeMode: 'contain' },
  headerTextContainer: { marginLeft: wp('4%') },
  title: { fontSize: wp('4.8%'), fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: wp('3%'), color: '#E5E7EB', marginTop: hp('0.2%') },
  searchSection: { paddingHorizontal: wp('5%'), marginTop: hp('2.5%'), marginBottom: hp('1.5%') },
  searchContainer: { flexDirection: 'row', backgroundColor: '#EEF0FF', borderRadius: wp('3%'), alignItems: 'center', paddingHorizontal: wp('4%'), height: hp('6%') },
  searchIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#5B61B9', marginRight: wp('3%') },
  input: { flex: 1, fontSize: wp('3.8%'), color: '#111827', fontWeight: '500' },
  scrollContent: { paddingHorizontal: wp('5%'), paddingBottom: hp('12%') },
  sessionRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: hp('2.2%'), borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  iconBox: { width: wp('12%'), height: wp('12%'), backgroundColor: '#EEF0FF', borderRadius: wp('3%'), justifyContent: 'center', alignItems: 'center' },
  typeIcon: { width: wp('6.5%'), height: wp('6.5%'), resizeMode: 'contain' },
  textContainer: { flex: 1, marginLeft: wp('4.5%') },
  sessionTitle: { fontSize: wp('4.2%'), fontWeight: '700', color: '#111827' },
  sessionSub: { fontSize: wp('3.1%'), color: '#6B7280', marginTop: hp('0.3%') },
  arrowIcon: { width: wp('5%'), height: wp('5%'), tintColor: '#5B61B9', resizeMode: 'contain' },
});

export default PracticeSessionScreen;