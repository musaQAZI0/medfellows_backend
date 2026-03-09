import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import { STRINGS } from '../../utils/strings'; //
import * as session from '../../utils/session';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';

const ProgressScreen = () => {
  const navigation = useNavigation();
  const [userInfo, setUserInfo] = useState(null);
  const [focusTopics, setFocusTopics] = useState([]);
  const [performanceStats, setPerformanceStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      setUserInfo(data || null);
      if (data?.id) {
        fetchFocusAreas(data.id);
        fetchPerformanceStats(data.id);
      }
    });
  }, []);

  const fetchFocusAreas = async (customerId) => {
    try {
      const response = await authRequest(
        apiPaths.FOCUS_AREAS,
        { customer_id: customerId },
        true,
        false
      );

      if (response?.status === 1 && response?.result?.focus_areas) {
        setFocusTopics(response.result.focus_areas);
      }
    } catch (error) {
      console.error('Error fetching focus areas:', error);
    }
  };

  const fetchPerformanceStats = async (customerId) => {
    try {
      const response = await authRequest(
        apiPaths.PERFORMANCE_STATS,
        { customer_id: customerId },
        true,
        false
      );

      if (response?.status === 1 && response?.result) {
        setPerformanceStats(response.result);
      }
    } catch (error) {
      console.error('Error fetching performance stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const displayName = useMemo(() => {
    return userInfo?.fullname || userInfo?.fullName || userInfo?.name || '';
  }, [userInfo]);

  const displayEmail = useMemo(() => {
    return userInfo?.email || userInfo?.email_address || '';
  }, [userInfo]);

  const daysOfWeek = [
    STRINGS.DAY_MON, STRINGS.DAY_TUE, STRINGS.DAY_WED,
    STRINGS.DAY_THU, STRINGS.DAY_FRI, STRINGS.DAY_SAT, STRINGS.DAY_SUN
  ];

  const formatTime = (minutes) => {
    if (!minutes) return '0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const totalAttempted = performanceStats
    ? performanceStats.correct_answers + performanceStats.wrong_answers + performanceStats.skipped_questions
    : 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBox} onPress={() => navigation.goBack()}>
          <Image source={require('../../assets/images/ic_back_arrow_white.png')} style={styles.backIcon} />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
           <Text style={styles.headerTitle}>{STRINGS.PROGRESS_TITLE}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileSection}>
          <Image source={require('../../assets/myprofile-icons/person.png')} style={styles.profileImage} />
          <Text style={styles.userName}>{displayName}</Text>
          <Text style={styles.userEmail}>{displayEmail}</Text>
        </View>

        <View style={styles.streakCard}>
          <View style={styles.streakRow}>
            <View style={styles.streakIconBg}>
               <Image source={require('../../assets/homescreen-icons/fire.png')} style={styles.streakIcon} />
            </View>
            <View>
              <Text style={styles.streakNumber}>12 {STRINGS.STREAK_DAYS_LABEL}</Text>
              <Text style={styles.streakSub}>{STRINGS.STREAK_LABEL}</Text>
            </View>
          </View>

          <View style={styles.daysRow}>
            {daysOfWeek.map((day, index) => (
              <View key={index} style={styles.dayItem}>
                <View style={[
                  styles.checkCircle,
                  index < 3 ? styles.checkCircleActive : styles.checkCircleInactive
                ]}>
                   {index < 3 && <Text style={styles.checkMark}>✓</Text>}
                </View>
                <Text style={styles.dayText}>{day}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.segmentedWrapper}>
          <TouchableOpacity style={styles.segmentInactive}>
            <Text style={styles.segmentTextInactive}>{STRINGS.SEGMENT_MOCK}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.segmentActive}>
            <Text style={styles.segmentTextActive}>{STRINGS.SEGMENT_TRAINING}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>{STRINGS.SUMMARY_TITLE}</Text>
          {isLoading ? (
            <ActivityIndicator size="large" color="#5B61B9" style={{ marginVertical: hp('3%') }} />
          ) : (
            <>
              <View style={styles.attemptedRow}>
                <Text style={styles.bigNumber}>{totalAttempted}</Text>
                <Text style={styles.attemptedSub}>{STRINGS.ATTEMPTED_QUESTIONS}</Text>
              </View>

              <View style={styles.progressBarRow}>
                <View style={[styles.progressGreen, { flex: performanceStats?.correct_answers || 0 }]} />
                <View style={[styles.progressRed, { flex: performanceStats?.wrong_answers || 0 }]} />
                <View style={[styles.progressGray, { flex: performanceStats?.skipped_questions || 0.1 }]} />
              </View>

              <View style={styles.statList}>
                <View style={styles.statRow}>
                  <View style={styles.statLabelBox}>
                    <View style={[styles.dot, { backgroundColor: '#4CAF50' }]} />
                    <Text style={styles.statLabelText}>{STRINGS.CORRECT_ATTEMPTED}</Text>
                  </View>
                  <Text style={styles.statValue}>{performanceStats?.correct_answers || 0}</Text>
                </View>
                <View style={styles.statRow}>
                  <View style={styles.statLabelBox}>
                    <View style={[styles.dot, { backgroundColor: '#F44336' }]} />
                    <Text style={styles.statLabelText}>{STRINGS.WRONG_ATTEMPTED}</Text>
                  </View>
                  <Text style={styles.statValue}>{performanceStats?.wrong_answers || 0}</Text>
                </View>
                <View style={styles.statRow}>
                  <View style={styles.statLabelBox}>
                    <View style={[styles.dot, { backgroundColor: '#E0E0E0' }]} />
                    <Text style={styles.statLabelText}>{STRINGS.SKIPPED}</Text>
                  </View>
                  <Text style={styles.statValue}>{performanceStats?.skipped_questions || 0}</Text>
                </View>
              </View>
            </>
          )}
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>{STRINGS.TIME_SPENT_TITLE}</Text>
          {isLoading ? (
            <ActivityIndicator size="small" color="#5B61B9" style={{ marginVertical: hp('2%') }} />
          ) : (
            <>
              <Text style={styles.timeValue}>{formatTime(performanceStats?.total_time_spent_minutes)}</Text>
              <View style={styles.trendRow}>
                <View style={styles.trendIcon}>
                   <Image source={require('../../assets/homescreen-icons/up-arrow.png')} style={styles.trendArrow} />
                </View>
                <Text style={styles.trendText}>{performanceStats?.total_exams || 0} {STRINGS.TIME_INCREASE_LABEL}</Text>
              </View>
            </>
          )}
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>{STRINGS.FOCUS_AREAS_TITLE}</Text>
          <Text style={styles.focusSub}>{STRINGS.FOCUS_AREAS_SUB}</Text>

          {isLoading ? (
            <ActivityIndicator size="small" color="#5B61B9" style={{ marginVertical: hp('3%') }} />
          ) : focusTopics.length > 0 ? (
            <>
              <View style={styles.tableHeader}>
                <Text style={styles.tableHeadLabel}>{STRINGS.TABLE_HEADER_TOPICS}</Text>
                <Text style={styles.tableHeadLabel}>{STRINGS.TABLE_HEADER_INCORRECT}</Text>
              </View>

              {focusTopics.map((item, idx) => (
                <View key={idx} style={styles.tableRow}>
                  <Text style={styles.topicName}>{item.name}</Text>
                  <Text style={styles.topicCount}>{item.incorrect_count}</Text>
                </View>
              ))}

              <TouchableOpacity style={styles.startBtn} activeOpacity={0.8}>
                <Text style={styles.startBtnText}>{STRINGS.START_PRACTICING_BTN}</Text>
              </TouchableOpacity>
            </>
          ) : (
            <Text style={styles.focusSub}>No focus areas available. Complete some exams to see your weak topics.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles remain the same...
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F3F3' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#5B61B9', paddingHorizontal: wp('6%'), paddingTop: hp('2.5%'), paddingBottom: hp('2.5%') },
  backBox: { width: wp('9%'), height: wp('9%'), backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#fff', resizeMode: 'contain' },
  headerTextContainer: { flex: 1, marginLeft: wp('4%') },
  headerTitle: { fontSize: wp('5%'), fontWeight: '600', color: '#fff' },
  scrollContent: { paddingHorizontal: wp('6%'), paddingBottom: hp('15%'), paddingTop: hp('3%') },
  profileSection: { alignItems: 'center', marginBottom: hp('3%') },
  profileImage: { width: wp('22%'), height: wp('22%'), borderRadius: wp('11%'), marginBottom: hp('1.5%') },
  userName: { fontSize: wp('5%'), fontWeight: '700', color: '#111827' },
  userEmail: { fontSize: wp('3.5%'), color: '#6B7280', fontWeight: '500' },
  streakCard: { backgroundColor: '#fff', borderRadius: wp('4%'), padding: wp('5%'), marginBottom: hp('2.5%') },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: wp('4%'), marginBottom: hp('2.5%') },
  streakIconBg: { width: wp('12%'), height: wp('12%'), backgroundColor: '#fff', borderRadius: wp('6%'), justifyContent: 'center', alignItems: 'center' },
  streakIcon: { width: wp('6.5%'), height: wp('6.5%'), tintColor: '#5B61B9' },
  streakNumber: { fontSize: wp('4.8%'), fontWeight: '700', color: '#111827' },
  streakSub: { fontSize: wp('3.2%'), color: '#6B7280', fontWeight: '500' },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: wp('1%') },
  dayItem: { alignItems: 'center', gap: hp('1%') },
  checkCircle: { width: wp('6%'), height: wp('6%'), borderRadius: wp('3.5%'), justifyContent: 'center', alignItems: 'center' },
  checkCircleActive: { backgroundColor: '#5B61B9' },
  checkCircleInactive: { backgroundColor: '#111827' },
  checkMark: { color: '#fff', fontSize: wp('3%'), fontWeight: 'bold' },
  dayText: { fontSize: wp('2.8%'), color: '#4B5563', fontWeight: '600' },
  segmentedWrapper: { flexDirection: 'row', backgroundColor: '#E5E7EB', borderRadius: wp('3%'), padding: 5, marginBottom: hp('3%') },
  segmentActive: { flex: 1, backgroundColor: '#5B61B9', borderRadius: wp('2.5%'), paddingVertical: hp('1.2%'), alignItems: 'center' },
  segmentInactive: { flex: 1, paddingVertical: hp('1.2%'), alignItems: 'center' },
  segmentTextActive: { color: '#fff', fontWeight: '700', fontSize: wp('3.8%') },
  segmentTextInactive: { color: '#6B7280', fontWeight: '600', fontSize: wp('3.8%') },
  summaryCard: { backgroundColor: '#fff', borderRadius: wp('4%'), padding: wp('5%'), marginBottom: hp('2.5%'), borderWidth: 1, borderColor: '#F3F4F6', elevation: 1 },
  cardTitle: { fontSize: wp('4.2%'), fontWeight: '700', color: '#111827', marginBottom: hp('1.5%') },
  attemptedRow: { flexDirection: 'row', alignItems: 'baseline', gap: wp('2%'), marginBottom: hp('2%') },
  bigNumber: { fontSize: wp('8.5%'), fontWeight: '700', color: '#111827' },
  attemptedSub: { fontSize: wp('3.6%'), color: '#6B7280', fontWeight: '500' },
  progressBarRow: { flexDirection: 'row', height: hp('1.4%'), borderRadius: wp('1%'), overflow: 'hidden', marginBottom: hp('3.5%') },
  progressGreen: { backgroundColor: '#4CAF50' },
  progressRed: { backgroundColor: '#F44336' },
  progressGray: { backgroundColor: '#EEF0FF' },
  statList: { gap: hp('1.8%') },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statLabelBox: { flexDirection: 'row', alignItems: 'center', gap: wp('3%') },
  dot: { width: wp('2.8%'), height: wp('2.8%'), borderRadius: wp('1.4%') },
  statLabelText: { fontSize: wp('3.6%'), color: '#4B5563', fontWeight: '500' },
  statValue: { fontSize: wp('3%'), fontWeight: '500', color: '#111827' },
  timeValue: { fontSize: wp('7.5%'), fontWeight: '600', color: '#5B61B9', marginVertical: hp('0.5%') },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: wp('2%') },
  trendIcon: { width: wp('4.5%'), height: wp('4.5%'), borderRadius: wp('2.25%'), backgroundColor: '#4CAF50', justifyContent: 'center', alignItems: 'center' },
  trendArrow: { width: wp('2.5%'), height: wp('2.5%'), resizeMode: 'contain' },
  trendText: { color: '#6B7280', fontSize: wp('3.2%'), fontWeight: '500' },
  focusSub: { fontSize: wp('3.2%'), color: '#6B7280', marginBottom: hp('2%'), fontWeight: '500' },
  tableHeader: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#F3F4F6', paddingBottom: hp('1%'), marginBottom: hp('1%') },
  tableHeadLabel: { fontSize: wp('3%'), fontWeight: '600', color: '#111827' },
  tableRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: hp('1.2%'), borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  topicName: { fontSize: wp('3.5%'), color: '#6B7280', fontWeight: '500' },
  topicCount: { fontSize: wp('3.2%'), color: '#F44336', fontWeight: '700' },
  startBtn: { backgroundColor: '#5B61B9', paddingVertical: hp('1.5%'), borderRadius: wp('3%'), marginTop: hp('3%'), alignItems: 'center', elevation: 3 },
  startBtnText: { color: '#fff', fontSize: wp('4.2%'), fontWeight: '700' },
});

export default ProgressScreen;
