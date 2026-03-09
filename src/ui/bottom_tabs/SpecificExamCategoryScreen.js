import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// MedFellows Constants & Strings
import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings';
const SpecificExamCategoryScreen = ({ navigation }) => {
  const focusAreas = [
    {
      id: 1,
      label: STRINGS.PRACTICE_QUES_LABEL, //
      title: STRINGS.PRACTICE_QUES_TITLE, //
      description: STRINGS.PRACTICE_QUES_DESC, //
    },
    {
      id: 2,
      label: STRINGS.ARCHIVE_LABEL_DATE, //
      title: STRINGS.ARCHIVE_TITLE_FOCUS, //
      description: STRINGS.ARCHIVE_DESC, //
    },
  ];

  const handleNavigation = (id) => {
    if (id === 2) {
      navigation.navigate(STACK.PRACTICE_SESSION_SCREEN);
    } else {
      navigation.navigate(STACK.TOPICS_LIBRARY_SCREEN);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBox}
            onPress={() => navigation.goBack()}
          >
            <Image
              source={require('../../assets/images/ic_back_arrow_white.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>{STRINGS.FOCUS_AREA_TITLE}</Text>
            <Text style={styles.subtitle}>{STRINGS.FOCUS_AREA_SUBTITLE}</Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {focusAreas.map((area) => (
            <View key={area.id} style={styles.card}>
              <View style={styles.labelContainer}>
                <Text style={styles.label}>{area.label}</Text>
              </View>

              <Text style={styles.examTitle}>{area.title}</Text>
              <Text style={styles.examDescription}>{area.description}</Text>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.viewButton}
                  onPress={() => handleNavigation(area.id)}
                >
                  <Text style={styles.viewText}>{STRINGS.VIEW_BTN}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#5B61B9' },
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5B61B9',
    paddingTop: hp('2.5%'),
    paddingBottom: hp('2.5%'),
    paddingHorizontal: wp('6%'),
  },
  backBox: {
    width: wp('9%'),
    height: wp('9%'),
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: wp('2%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: { width: wp('4%'), height: wp('4%'), resizeMode: 'contain', tintColor: '#FFFFFF' },
  headerTextContainer: { marginLeft: wp('4%') },
  title: { fontSize: wp('4.8%'), fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: wp('3.2%'), color: '#E5E7EB', marginTop: hp('0.3%') },
  scrollContent: { paddingHorizontal: wp('5%'), paddingTop: hp('2.5%'), paddingBottom: hp('15%') },
  card: {
    backgroundColor: '#fff',
    borderRadius: wp('4%'),
    padding: wp('5%'),
    marginBottom: hp('2.5%'),
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 3,
  },
  labelContainer: {
    backgroundColor: '#EEF0FF',
    alignSelf: 'flex-start',
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.5%'),
    borderRadius: wp('4%'),
    marginBottom: hp('1.5%'),
  },
  label: { fontSize: wp('2.8%'), color: '#5B61B9', fontWeight: '700' },
  examTitle: { fontSize: wp('4.2%'), fontWeight: '800', color: '#111827', marginBottom: hp('0.5%') },
  examDescription: { fontSize: wp('3.4%'), color: '#6B7280', lineHeight: hp('2.2%'), marginBottom: hp('2%') },
  actionRow: { alignItems: 'flex-end' },
  viewButton: { backgroundColor: '#5B61B9', paddingHorizontal: wp('6%'), paddingVertical: hp('1%'), borderRadius: wp('5%') },
  viewText: { color: '#fff', fontSize: wp('3.2%'), fontWeight: '700' },
});

export default SpecificExamCategoryScreen;