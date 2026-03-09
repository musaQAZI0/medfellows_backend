import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { STRINGS } from '../../utils/strings'; //

const CreateExamScreen = () => {
  // Topics zlokalizowane
  const DUMMY_TOPICS = [
    STRINGS.TOPIC_PUBLIC_HEALTH,
    STRINGS.TOPIC_EMERGENCY_MED,
    STRINGS.TOPIC_MED_JURIS,
    STRINGS.TOPIC_CONS_DENTISTRY,
    STRINGS.TOPIC_PHARMACOLOGY,
  ];

  const durations = [
    `10 ${STRINGS.MIN_UNIT}`,
    `20 ${STRINGS.MIN_UNIT}`,
    `30 ${STRINGS.MIN_UNIT}`,
    `40 ${STRINGS.MIN_UNIT}`,
    `60 ${STRINGS.MIN_UNIT}`
  ];

  const [examTitle, setExamTitle] = useState('');
  const [questions, setQuestions] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(durations[0]);
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [notes, setNotes] = useState('');

  const BRAND_PURPLE = "#5A63AB";

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{STRINGS.CREATE_NEW_EXAM_TITLE}</Text>
          <Text style={styles.headerSub}>{STRINGS.CREATE_NEW_EXAM_SUBTITLE}</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>{STRINGS.EXAM_TITLE_LABEL}</Text>
          <TextInput
            value={examTitle}
            onChangeText={setExamTitle}
            placeholder={STRINGS.EXAM_TITLE_PLACEHOLDER}
            placeholderTextColor={BRAND_PURPLE}
            style={[styles.input, { color: BRAND_PURPLE }]}
          />

          <Text style={styles.label}>{STRINGS.NUM_QUESTIONS_LABEL}</Text>
          <Text style={styles.subtitle}>{STRINGS.NUM_QUESTIONS_SUBTITLE}</Text>
          <TextInput
            value={questions}
            onChangeText={setQuestions}
            placeholder={STRINGS.NUM_QUESTIONS_PLACEHOLDER}
            placeholderTextColor={BRAND_PURPLE}
            keyboardType="numeric"
            style={[styles.input, { color: BRAND_PURPLE }]}
          />

          <Text style={styles.label}>{STRINGS.EXAM_DURATION_LABEL}</Text>
          <View style={styles.durationRow}>
            {durations.map(item => (
              <TouchableOpacity
                key={item}
                onPress={() => setSelectedDuration(item)}
                style={[
                  styles.durationBtn,
                  selectedDuration === item && styles.durationActive,
                ]}
              >
                <Text
                  style={[
                    styles.durationText,
                    selectedDuration === item && styles.durationTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>{STRINGS.SELECT_TOPICS_LABEL}</Text>
          <TouchableOpacity
            style={styles.dropdown}
            activeOpacity={0.7}
            onPress={() => setTopicsOpen(!topicsOpen)}
          >
            <Text style={[styles.dropdownText, { color: BRAND_PURPLE }]}>
              {selectedTopic || STRINGS.SELECT_TOPICS_PLACEHOLDER}
            </Text>
            <Image
              source={require('../../assets/myprofile-icons/right_arrow.png')}
              style={[styles.dropdownIcon, topicsOpen && { transform: [{ rotate: '90deg' }] }]}
            />
          </TouchableOpacity>

          {topicsOpen && (
            <View style={styles.dropdownList}>
              {DUMMY_TOPICS.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setSelectedTopic(item);
                    setTopicsOpen(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.label}>{STRINGS.ADDITIONAL_NOTES_LABEL}</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder={STRINGS.ADDITIONAL_NOTES_PLACEHOLDER}
            placeholderTextColor={BRAND_PURPLE}
            multiline
            style={[styles.input, styles.notesInput, { color: BRAND_PURPLE }]}
          />

          <TouchableOpacity style={styles.button} activeOpacity={0.8}>
            <Text style={styles.buttonText}>{STRINGS.CREATE_EXAM_BTN}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles remain the same...
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { paddingBottom: hp('15%') },
  header: {
    backgroundColor: '#5B61B9',
    paddingTop: hp('2.5%'),
    paddingBottom: hp('2.5%'),
    paddingHorizontal: wp('6%'),
  },
  headerTitle: { color: '#FFFFFF', fontSize: wp('4.8%'), fontWeight: '700' },
  headerSub: { color: '#E5E7EB', fontSize: wp('3.2%'), marginTop: hp('0.8%'), lineHeight: hp('2.2%') },
  form: { paddingHorizontal: wp('6%'), paddingTop: hp('2%') },
  label: { fontSize: wp('3.8%'), fontWeight: '700', color: '#111827', marginTop: hp('2.5%'), marginBottom: hp('0.8%') },
  subtitle: { fontSize: wp('2.8%'), color: '#6B7280', marginBottom: hp('1%') },
  input: { backgroundColor: '#EEF0FF', borderRadius: wp('2.5%'), paddingHorizontal: wp('4%'), paddingVertical: hp('1.5%'), fontSize: wp('3.4%'), borderWidth: 1, borderColor: '#E0E4FF' },
  notesInput: { height: hp('12%'), textAlignVertical: 'top' },
  durationRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: hp('0.5%') },
  durationBtn: { width: wp('16%'), paddingVertical: hp('1.2%'), borderRadius: wp('2%'), backgroundColor: '#EEF0FF', alignItems: 'center', borderWidth: 1, borderColor: '#E0E4FF' },
  durationActive: { backgroundColor: '#5B61B9', borderColor: '#5B61B9' },
  durationText: { fontSize: wp('3%'), color: '#5B61B9', fontWeight: '600' },
  durationTextActive: { color: '#FFFFFF' },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#EEF0FF', borderRadius: wp('2.5%'), padding: wp('4%'), borderWidth: 1, borderColor: '#E0E4FF' },
  dropdownText: { fontSize: wp('3.4%') },
  dropdownIcon: { width: wp('3.5%'), height: wp('3.5%'), tintColor: '#5B61B9', resizeMode: 'contain' },
  dropdownList: { backgroundColor: '#EEF0FF', borderRadius: wp('2.5%'), marginTop: hp('0.5%'), borderWidth: 1, borderColor: '#E0E4FF' },
  dropdownItem: { paddingVertical: hp('1.5%'), paddingHorizontal: wp('4%'), borderBottomWidth: 1, borderBottomColor: '#E0E4FF' },
  dropdownItemText: { fontSize: wp('3.3%'), color: '#374151' },
  button: { backgroundColor: '#5B61B9', paddingVertical: hp('2%'), borderRadius: wp('3%'), marginTop: hp('5%'), alignItems: 'center', elevation: 4 },
  buttonText: { color: '#FFFFFF', fontSize: wp('3.8%'), fontWeight: '700' },
});

export default CreateExamScreen;