import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Modal,
  StatusBar,
  ActivityIndicator,
  Alert
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import * as session from '../../utils/session';

// 🔴 ARRAY MOCK DATA: Isko empty `[]` mat rakhna jab tak API na lag jaye.
const QUESTIONS = [
  {
    id: 1,
    question: 'A 45-year-old patient presents with crushing chest pain radiating to the left arm, sweating, and shortness of breath. Which diagnostic test is most specific for confirming myocardial infarction (MI)?',
    options: ['Echocardiography', 'Troponin I level', 'Chest X-ray', 'Electrocardiogram (ECG)'],
    correctAnswerIndex: 1,
    explanation: 'Troponin I is a cardiac-specific biomarker released into the blood when heart muscle cells are damaged. It is the most specific and sensitive test for diagnosing myocardial infarction.'
  },
  {
    id: 2,
    question: 'Which vitamin deficiency causes scurvy?',
    options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
    correctAnswerIndex: 2,
    explanation: 'Scurvy is caused by a deficiency of Vitamin C (ascorbic acid), which is essential for collagen synthesis. Symptoms include bleeding gums and skin hemorrhages.'
  }
];

const PracticeQuestionScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [showSkipModal, setShowSkipModal] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [bookmarks, setBookmarks] = useState({});
  const [userInfo, setUserInfo] = useState(null);

  const [userChoices, setUserChoices] = useState(new Array(QUESTIONS.length).fill(null));

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      setUserInfo(data);
    });
  }, []);

  const toggleBookmark = async (questionId) => {
    try {
      const userId = userInfo?.id;
      if (!userId) {
        Alert.alert('Error', 'Please login to bookmark questions');
        return;
      }

      const isBookmarked = bookmarks[questionId];
      const endpoint = isBookmarked ? apiPaths.BOOKMARK_REMOVE : apiPaths.BOOKMARK_ADD;

      const response = await authRequest(
        endpoint,
        {
          customer_id: userId,
          question_id: questionId
        },
        true,
        false
      );

      if (response?.status === 1) {
        setBookmarks(prev => ({ ...prev, [questionId]: !isBookmarked }));
      } else {
        Alert.alert('Error', response?.message || 'Failed to update bookmark');
      }
    } catch (error) {
      console.error('Error toggling bookmark:', error);
      Alert.alert('Error', 'Failed to update bookmark');
    }
  };

  // 1️⃣ CURRENT QUESTION GET KIYA
  const currentQuestion = QUESTIONS[currentIndex];

  // 2️⃣ 🛡️ GUARD CLAUSE: Agar data nahi hai, toh yahin se wapis bhej do (Crash prevention)
  if (!currentQuestion || !currentQuestion.options) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#5B61B9" />
        <Text style={{ color: '#5B61B9', fontSize: 16, fontWeight: 'bold', marginTop: 15 }}>
          Ładowanie pytania...
        </Text>
      </SafeAreaView>
    );
  }

  // 3️⃣ AGAR DATA HAI TOH NORMAL FUNCTIONS CHALEIN GE
  const onBackPress = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setSelectedOption(userChoices[currentIndex - 1]);
      setIsAnswerRevealed(false);
    } else {
      navigation.goBack();
    }
  };

  const onNextPress = () => {
    if (selectedOption === null) {
      setShowSkipModal(true);
      return;
    }

    if (!isAnswerRevealed) {
      const updatedChoices = [...userChoices];
      updatedChoices[currentIndex] = selectedOption;
      setUserChoices(updatedChoices);
      setIsAnswerRevealed(true);
    } else {
      if (currentIndex < QUESTIONS.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedOption(null);
        setIsAnswerRevealed(false);
      } else {
        navigation.navigate(STACK.RESULT_SCREEN_NEW, {
          questions: QUESTIONS,
          userChoices: userChoices
        });
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#5B61B9" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBox} onPress={onBackPress}>
          <Image source={require('../../assets/images/ic_back_arrow_white.png')} style={styles.backIcon} />
        </TouchableOpacity>

        <View style={styles.breadcrumbContainer}>
          <Text style={styles.breadcrumbText}>LDEK</Text>
          <Image source={require('../../assets/myprofile-icons/right_arrow.png')} style={styles.breadcrumbArrow} />
          <Text style={styles.breadcrumbText}>{STRINGS?.QUIZ_BREADCRUMB_PRACTICE}</Text>
          <Image source={require('../../assets/myprofile-icons/right_arrow.png')} style={styles.breadcrumbArrow} />
          <Text style={styles.breadcrumbTextActive}>{STRINGS?.TOPIC_PUBLIC_HEALTH}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.infoRow}>
          <Text style={styles.questionCount}>
            {STRINGS?.QUIZ_QUESTION_OF} {currentIndex + 1} z {QUESTIONS.length}
          </Text>

          <View style={styles.rightIcons}>
            <TouchableOpacity
              style={[styles.utilityBtn, bookmarks[currentQuestion.id] && styles.utilityBtnActive1]}
              onPress={() => toggleBookmark(currentQuestion.id)}
            >
              <Image
                source={bookmarks[currentQuestion.id] ? require('../../assets/homescreen-icons/bookmark_selected.png') : require('../../assets/homescreen-icons/bookmark.png')}
                style={[styles.utilityIcon, bookmarks[currentQuestion.id] && { tintColor: '#fff' }]}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.utilityBtnActive} onPress={() => setShowExplanation(true)}>
              <Image source={require('../../assets/homescreen-icons/info.png')} style={styles.utilityIconWhite} />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        {currentQuestion.options.map((opt, index) => {
          const isSelected = selectedOption === index;
          const isCorrect = index === currentQuestion.correctAnswerIndex;

          let boxStyle = [styles.optionBox];
          if (isAnswerRevealed) {
            if (isCorrect) boxStyle.push(styles.optionCorrect);
            else if (isSelected && !isCorrect) boxStyle.push(styles.optionWrong);
          } else if (isSelected) {
            boxStyle.push(styles.optionSelected);
          }

          return (
            <TouchableOpacity
              key={index}
              disabled={isAnswerRevealed}
              activeOpacity={0.8}
              style={boxStyle}
              onPress={() => setSelectedOption(isSelected ? null : index)}
            >
              <View style={[styles.radioCircle, (isSelected || (isAnswerRevealed && isCorrect)) && styles.radioCircleActive]}>
                {(isSelected || (isAnswerRevealed && isCorrect)) && <View style={styles.radioDot} />}
              </View>
              <Text style={styles.optionText}>{opt}</Text>

              {isAnswerRevealed && isCorrect && (
                <View style={styles.labelCorrect}>
                  <Text style={styles.labelText}>{STRINGS?.QUIZ_CORRECT_TAG}</Text>
                </View>
              )}
              {isAnswerRevealed && isSelected && !isCorrect && (
                <View style={styles.labelWrong}>
                  <Text style={styles.labelText}>{STRINGS?.QUIZ_YOUR_ANSWER_TAG}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}

        <View style={styles.footerRow}>
          <TouchableOpacity style={styles.nextButton} onPress={onNextPress} activeOpacity={0.8}>
            <Text style={styles.nextText}>
                {currentIndex === QUESTIONS.length - 1 && isAnswerRevealed ? STRINGS?.QUIZ_BTN_FINISH : (isAnswerRevealed ? STRINGS?.QUIZ_BTN_NEXT : STRINGS?.QUIZ_BTN_CHECK)}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.speakerBtn}>
            <Image source={require('../../assets/homescreen-icons/speaker.png')} style={styles.speakerIcon} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* --- Explanation Modal --- */}
      <Modal transparent visible={showExplanation} animationType="fade" onRequestClose={() => setShowExplanation(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.explanationContent}>
            <View style={styles.explanationHeader}>
               <Text style={styles.explanationLabel}>{STRINGS?.EXPLANATION_LABEL}</Text>
               <TouchableOpacity onPress={() => setShowExplanation(false)} style={styles.closeExplanationBtn}>
                 <Text style={styles.closeIconText}>✕</Text>
               </TouchableOpacity>
            </View>
            <ScrollView style={styles.explanationScroll}>
                <Text style={styles.explanationText}>{currentQuestion.explanation}</Text>
            </ScrollView>

            <View style={styles.explanationFooter}>
                <TouchableOpacity style={styles.readArticleBtn}>
                   <Image source={require('../../assets/homescreen-icons/info.png')} style={styles.articleIcon} />
                   <Text style={styles.readArticleText}>{STRINGS?.READ_ARTICLE}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.viewRelatedBtn} onPress={() => setShowExplanation(false)}>
                   <Text style={styles.viewRelatedText}>{STRINGS?.VIEW_RELATED_QUES}</Text>
                </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* --- Skip Modal --- */}
      <Modal transparent visible={showSkipModal} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.skipModalContent}>
            <Text style={styles.modalTitle}>{STRINGS?.MODAL_NO_SELECTED_TITLE}</Text>
            <Text style={styles.modalSubTitle}>{STRINGS?.MODAL_NO_SELECTED_SUB}</Text>
            <View style={styles.modalButtonRow}>
              <TouchableOpacity style={styles.goBackBtn} onPress={() => setShowSkipModal(false)}>
                <Text style={styles.goBackText}>{STRINGS?.BTN_GO_BACK}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.skipBtn} onPress={() => {
                  setShowSkipModal(false);
                  if (currentIndex < QUESTIONS.length - 1) {
                    setCurrentIndex((prev) => prev + 1);
                    setSelectedOption(null);
                    setIsAnswerRevealed(false);
                  }
              }}>
                <Text style={styles.skipText}>{STRINGS?.BTN_SKIP_QUESTION}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#5B61B9', paddingHorizontal: wp('5%'), paddingTop: hp('1.5%'), paddingBottom: hp('2.5%') },
  backBox: { width: wp('9%'), height: wp('9%'), backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#fff', resizeMode: 'contain' },
  breadcrumbContainer: { flexDirection: 'row', alignItems: 'center', marginLeft: wp('4%') },
  breadcrumbText: { color: '#D1D5DB', fontSize: wp('2.8%'), fontWeight: '500' },
  breadcrumbTextActive: { color: '#FFFFFF', fontSize: wp('2.8%'), fontWeight: '600' },
  breadcrumbArrow: { width: wp('2.2%'), height: wp('2.2%'), tintColor: '#D1D5DB', marginHorizontal: wp('1%'), resizeMode: 'contain' },
  container: { paddingHorizontal: wp('5%'), paddingBottom: hp('4%') },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: hp('2%'), marginBottom: hp('1.5%') },
  questionCount: { fontSize: wp('3.6%'), color: '#111827', fontWeight: '700' },
  rightIcons: { flexDirection: 'row', gap: wp('2.5%') },
  utilityBtn: { width: wp('9.5%'), height: wp('9.5%'), backgroundColor: '#EEF0FF', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  utilityBtnActive1: { backgroundColor: '#5B61B9' },
  utilityBtnActive: { width: wp('9.5%'), height: wp('9.5%'), backgroundColor: '#5B61B9', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  utilityIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#5B61B9', resizeMode: 'contain' },
  utilityIconWhite: { width: wp('5%'), height: wp('5%'), tintColor: '#fff', resizeMode: 'contain' },
  questionText: { fontSize: wp('4.1%'), color: '#111827', fontWeight: '800', lineHeight: hp('2.8%'), marginBottom: hp('2.5%') },
  optionBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', padding: wp('4%'), borderRadius: wp('2.5%'), marginBottom: hp('1.2%'), borderWidth: 1.5, borderColor: 'transparent' },
  optionSelected: { borderColor: '#5B61B9', backgroundColor: '#EEF0FF' },
  optionCorrect: { borderColor: '#4CAF50', backgroundColor: '#E8F5E9' },
  optionWrong: { borderColor: '#F44336', backgroundColor: '#FFEBEE' },
  labelCorrect: { backgroundColor: '#4CAF50', paddingHorizontal: wp('2%'), paddingVertical: hp('0.3%'), borderRadius: 4 },
  labelWrong: { backgroundColor: '#F44336', paddingHorizontal: wp('2%'), paddingVertical: hp('0.3%'), borderRadius: 4 },
  labelText: { color: '#fff', fontSize: wp('2.8%'), fontWeight: '700' },
  radioCircle: { width: wp('4.8%'), height: wp('4.8%'), borderRadius: wp('2.4%'), borderWidth: 1.5, borderColor: '#111827', marginRight: wp('3.5%'), justifyContent: 'center', alignItems: 'center' },
  radioCircleActive: { borderColor: '#5B61B9' },
  radioDot: { width: wp('2.5%'), height: wp('2.5%'), borderRadius: wp('1.25%'), backgroundColor: '#5B61B9' },
  optionText: { fontSize: wp('3.7%'), color: '#1F2937', fontWeight: '600', flex: 1 },
  footerRow: { flexDirection: 'row', alignItems: 'center', marginTop: hp('2%'), gap: wp('3%') },
  nextButton: { flex: 1, backgroundColor: '#5B61B9', height: hp('6.5%'), borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center', elevation: 2 },
  nextText: { color: '#FFFFFF', fontSize: wp('4.1%'), fontWeight: '700' },
  speakerBtn: { width: wp('13%'), height: hp('6.5%'), borderRadius: wp('2%'), backgroundColor: '#5B61B9', justifyContent: 'center', alignItems: 'center', opacity: 0.9 },
  speakerIcon: { width: wp('6.5%'), height: wp('6.5%'), tintColor: '#fff', resizeMode: 'contain' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  explanationContent: { width: wp('88%'), height: hp('60%'), backgroundColor: '#E1E4F8', borderRadius: wp('5%'), padding: wp('6%') },
  explanationHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: hp('2%') },
  explanationLabel: { color: '#5B61B9', fontSize: wp('4%'), fontWeight: '600' },
  closeExplanationBtn: { width: wp('8%'), height: wp('8%'), backgroundColor: '#5B61B9', borderRadius: wp('1.5%'), justifyContent: 'center', alignItems: 'center' },
  closeIconText: { color: '#fff', fontSize: wp('3.5%'), fontWeight: '700' },
  explanationScroll: { flex: 1, marginBottom: hp('2%') },
  explanationText: { color: '#374151', fontSize: wp('4%'), lineHeight: hp('2.8%'), fontWeight: '500' },
  explanationFooter: { gap: hp('1.5%'), marginTop: hp('1%') },
  readArticleBtn: { flexDirection: 'row', backgroundColor: '#5B61B9', height: hp('6.5%'), borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  readArticleText: { color: '#fff', fontSize: wp('4%'), fontWeight: '700', marginLeft: wp('2%') },
  articleIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#fff', resizeMode: 'contain' },
  viewRelatedBtn: { backgroundColor: '#fff', height: hp('6.5%'), borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#5B61B9' },
  viewRelatedText: { color: '#5B61B9', fontSize: wp('4%'), fontWeight: '700' },
  skipModalContent: { width: wp('80%'), backgroundColor: '#E1E4F8', borderRadius: wp('4%'), padding: wp('5%'), alignItems: 'center' },
  modalTitle: { fontSize: wp('4.8%'), fontWeight: '800', color: '#5B61B9', marginBottom: hp('1%') },
  modalSubTitle: { fontSize: wp('3.5%'), color: '#212429', textAlign: 'center', marginBottom: hp('2.5%'), lineHeight: wp('5%'), fontWeight: '500' },
  modalButtonRow: { flexDirection: 'row', justifyContent: 'space-between', gap: wp('2%') },
  goBackBtn: { flex: 1, backgroundColor: '#FFFFFF', paddingVertical: hp('1.5%'), borderRadius: wp('1.5%'), alignItems: 'center' },
  goBackText: { color: '#5B61B9', fontWeight: '800', fontSize: wp('3.5%') },
  skipBtn: { flex: 1, backgroundColor: '#5B61B9', paddingVertical: hp('1.5%'), borderRadius: wp('1.5%'), alignItems: 'center' },
  skipText: { color: '#FFFFFF', fontWeight: '800', fontSize: wp('3.5%') },
});

export default PracticeQuestionScreen;