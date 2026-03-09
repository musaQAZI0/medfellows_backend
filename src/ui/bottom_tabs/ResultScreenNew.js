import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView, StatusBar, SafeAreaView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// MedFellows Utilities & Strings
import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings'; //
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import * as session from '../../utils/session';

const ResultScreen = ({ navigation, route }) => {
  const { questions, userChoices, examId } = route.params;
  const [userInfo, setUserInfo] = useState(null);

  // Calculate Scores
  const correctCount = questions.reduce((acc, q, idx) =>
    acc + (userChoices[idx] === q.correctAnswerIndex ? 1 : 0), 0);
  const totalQuestions = questions.length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const wrongCount = totalQuestions - correctCount;

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      setUserInfo(data);
      if (data?.id && examId) {
        saveResultsToBackend(data.id);
      }
    });
  }, []);

  const saveResultsToBackend = async (customerId) => {
    try {
      if (!examId) {
        console.log('No examId provided, skipping save');
        return;
      }

      // Prepare exam results
      const examResult = questions.map((q, idx) => ({
        question_id: q.id || q.questionId,
        answer_id: userChoices[idx] !== null ? (q.options[userChoices[idx]]?.id || 0) : 0
      }));

      const response = await authRequest(
        apiPaths.EXAM_SUBMIT,
        {
          exam_id: examId,
          cust_id: customerId,
          correct_answer_total: correctCount,
          exam_result: JSON.stringify(examResult)
        },
        true,
        false
      );

      if (response?.status === 1) {
        console.log('Results saved successfully');
      } else {
        console.error('Failed to save results:', response?.message);
      }
    } catch (error) {
      console.error('Error saving results:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#5B61B9" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBox} onPress={() => navigation.goBack()}>
          <Image source={require('../../assets/images/ic_back_arrow_white.png')} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{STRINGS.RESULT_HEADER}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>{STRINGS.RESULT_PERFORMANCE}</Text>
          <View style={styles.scoreRow}>
            <Text style={styles.bigScore}>{percentage}%</Text>
            <Text style={styles.scoreSub}>{STRINGS.RESULT_TOTAL_SCORE}</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
               <Text style={[styles.statValue, { color: '#4CAF50' }]}>{correctCount}</Text>
               <Text style={styles.statLabel}>{STRINGS.RESULT_CORRECT}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
               <Text style={[styles.statValue, { color: '#F44336' }]}>{wrongCount}</Text>
               <Text style={styles.statLabel}>{STRINGS.RESULT_INCORRECT}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.reviewHeader}>{STRINGS.RESULT_REVIEW}</Text>

        {questions.map((item, idx) => {
          const userSelection = userChoices[idx];
          const isCorrect = userSelection === item.correctAnswerIndex;

          return (
            <View key={item.id} style={styles.resultCard}>
              <View style={styles.cardHeader}>
                <View style={styles.numberBadge}>
                   <Text style={styles.numberText}>{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}</Text>
                </View>
                {isCorrect ? (
                  <View style={styles.statusBadgeCorrect}>
                    <Text style={styles.statusText}>{STRINGS.RESULT_STATUS_CORRECT}</Text>
                  </View>
                ) : (
                  <View style={styles.statusBadgeWrong}>
                    <Text style={styles.statusText}>{STRINGS.RESULT_STATUS_WRONG}</Text>
                  </View>
                )}
              </View>

              <Text style={styles.questionText}>{item.question}</Text>

              <View style={styles.answerSection}>
                <View style={styles.answerRow}>
                   <Text style={styles.answerLabel}>{STRINGS.RESULT_LABEL_CORRECT}</Text>
                   <Text style={[styles.answerValue, { color: '#4CAF50' }]}>
                     {item.options[item.correctAnswerIndex]}
                   </Text>
                </View>

                {!isCorrect && (
                  <View style={styles.answerRow}>
                    <Text style={styles.answerLabel}>{STRINGS.RESULT_LABEL_YOUR}</Text>
                    <Text style={[styles.answerValue, { color: '#F44336' }]}>
                      {userSelection !== null ? item.options[userSelection] : STRINGS.RESULT_SKIPPED}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          );
        })}

        <TouchableOpacity
          style={styles.doneBtn}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.doneBtnText}>{STRINGS.RESULT_BTN_HOME}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F9FD' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#5B61B9', paddingHorizontal: wp('6%'), paddingTop: hp('1.5%'), paddingBottom: hp('3%') },
  backBox: { width: wp('9%'), height: wp('9%'), backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#fff', resizeMode: 'contain' },
  headerTitle: { fontSize: wp('5%'), fontWeight: '700', color: '#fff', marginLeft: wp('4%') },
  scrollContent: { paddingHorizontal: wp('5%'), paddingTop: hp('3%'), paddingBottom: hp('10%') },
  summaryCard: { backgroundColor: '#fff', borderRadius: wp('4%'), padding: wp('6%'), alignItems: 'center', elevation: 2, marginBottom: hp('3%') },
  summaryTitle: { fontSize: wp('4%'), color: '#6B7280', fontWeight: '600' },
  bigScore: { fontSize: wp('12%'), fontWeight: '800', color: '#5B61B9', marginTop: hp('1%') },
  scoreSub: { fontSize: wp('3.5%'), color: '#9CA3AF', fontWeight: '500' },
  statsContainer: { flexDirection: 'row', marginTop: hp('3%'), width: '100%', justifyContent: 'space-around' },
  statBox: { alignItems: 'center' },
  statValue: { fontSize: wp('5.5%'), fontWeight: '800' },
  statLabel: { fontSize: wp('3.2%'), color: '#6B7280', fontWeight: '600' },
  statDivider: { width: 1, height: '100%', backgroundColor: '#E5E7EB' },
  reviewHeader: { fontSize: wp('4.5%'), fontWeight: '700', color: '#111827', marginBottom: hp('2%') },
  resultCard: { backgroundColor: '#fff', borderRadius: wp('3.5%'), padding: wp('5%'), marginBottom: hp('2%'), borderWidth: 1, borderColor: '#EEF0FF' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: hp('1.5%'), alignItems: 'center' },
  numberBadge: { backgroundColor: '#EEF0FF', width: wp('9%'), height: wp('9%'), borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  numberText: { color: '#5B61B9', fontWeight: '800', fontSize: wp('3.4%') },
  statusBadgeCorrect: { backgroundColor: '#E8F5E9', paddingHorizontal: wp('3%'), paddingVertical: hp('0.5%'), borderRadius: wp('1.5%') },
  statusBadgeWrong: { backgroundColor: '#FFEBEE', paddingHorizontal: wp('3%'), paddingVertical: hp('0.5%'), borderRadius: wp('1.5%') },
  statusText: { fontSize: wp('3%'), fontWeight: '700' },
  questionText: { fontSize: wp('4%'), color: '#111827', fontWeight: '700', lineHeight: hp('2.8%') },
  answerSection: { marginTop: hp('2%'), gap: hp('1%'), borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: hp('1.5%') },
  answerRow: { flexDirection: 'column' },
  answerLabel: { fontSize: wp('3.2%'), color: '#6B7280', fontWeight: '600' },
  answerValue: { fontSize: wp('3.6%'), fontWeight: '700', marginTop: 2 },
  doneBtn: { backgroundColor: '#5B61B9', height: hp('7%'), borderRadius: wp('3%'), justifyContent: 'center', alignItems: 'center', marginTop: hp('2%') },
  doneBtnText: { color: '#fff', fontSize: wp('4.2%'), fontWeight: '700' }
});

export default ResultScreen;