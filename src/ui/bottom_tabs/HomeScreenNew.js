import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings'; //
import * as session from '../../utils/session';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';

const HomeScreen = ({ navigation }) => {
  const [userName, setUserName] = useState('');
  const [performanceStats, setPerformanceStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      const full = data?.fullname || data?.fullName || data?.name || '';
      const first = typeof full === 'string' ? full.trim().split(/\\s+/)[0] : '';
      setUserName(first || full || '');

      if (data?.id) {
        fetchPerformanceStats(data.id);
      } else {
        setIsLoading(false);
      }
    });
  }, []);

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
  // Przykładowe dane z tłumaczeniami
  const examsData = [
    { id: 'LEK', time: '50 min', ques: `35 pytania`, desc: STRINGS.LEK_DESC, img: require('../../assets/homescreen-icons/LEK.jpg') },
    { id: 'LDEK', time: '60 min', ques: `50 pytania`, desc: STRINGS.LDEK_DESC, img: require('../../assets/homescreen-icons/LDEK.jpg') }
  ];

  const coursesData = [
    { title: STRINGS.PUBLIC_HEALTH_TITLE, time: '50 min', desc: STRINGS.PUBLIC_HEALTH_DESC, isNew: false },
    { title: STRINGS.EMERGENCY_MED_TITLE, time: '1h', desc: STRINGS.EMERGENCY_MED_DESC, isNew: true },
    { title: STRINGS.CONS_DENTISTRY_TITLE, time: '50 min', desc: STRINGS.CONS_DENTISTRY_DESC, isNew: true },
    { title: STRINGS.MED_JURIS_TITLE, time: '1h', desc: STRINGS.MED_JURIS_DESC, isNew: false }
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.mainWrapper}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          <View style={styles.header}>
            <View>
              <Text style={styles.welcomeText}>{STRINGS.HOME_WELCOME}</Text>
              <Text style={styles.userName}>{userName || ''}</Text>
            </View>
            <TouchableOpacity style={styles.premiumButton} onPress={() => navigation.navigate(STACK.PREMIUM_SCREEN)}>
              <Image source={require('../../assets/homescreen-icons/premium.png')} style={styles.premiumIcon} />
              <Text style={styles.premiumText}>{STRINGS.HOME_TRY_PREMIUM}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Image source={require('../../assets/homescreen-icons/search.png')} style={styles.searchIcon} />
            <TextInput
              placeholder={STRINGS.HOME_SEARCH_PLACEHOLDER}
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
              selectionColor="#5B61B9"
            />
          </View>

          <Text style={styles.sectionTitle}>{STRINGS.HOME_YOUR_PROGRESS}</Text>
          <View style={styles.topicsCard}>
            <Text style={styles.topicsHeader}>{STRINGS.HOME_TOPICS_COVERED}</Text>
            {isLoading ? (
              <ActivityIndicator size="small" color="#FFFFFF" style={{ marginVertical: hp('2%') }} />
            ) : (
              <>
                <View style={styles.progressRow}>
                  <View style={styles.progressBarContainer}>
                    <View style={[styles.progressBar, {
                      width: performanceStats?.total_exams > 0
                        ? `${Math.min((performanceStats.total_exams / 20) * 100, 100)}%`
                        : '0%'
                    }]} />
                  </View>
                  <Text style={styles.topicsPercentage}>
                    {performanceStats?.total_exams || 0} {STRINGS.HOME_TOPICS_DESC}
                  </Text>
                </View>
                <Text style={styles.remainingTitle}>{STRINGS.HOME_REMAINING_MODULES}</Text>
                <View style={styles.modulesRow}>
                  {[STRINGS.MOD_CONS_DENTISTRY, STRINGS.MOD_EMERGENCY_MED, STRINGS.MOD_ORTHO, '+4'].map((item, index) => (
                    <View key={index} style={styles.moduleTag}>
                      <Text style={styles.moduleText}>{item}</Text>
                    </View>
                  ))}
                </View>
              </>
            )}
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <View style={styles.statIconHeader}>
                <Image source={require('../../assets/homescreen-icons/check_circle.png')} style={styles.statIconSmall} />
              </View>
              <Text style={styles.statLabel}>{STRINGS.HOME_CORRECT_ANSWERS}</Text>
              {isLoading ? (
                <ActivityIndicator size="small" color="#5B61B9" style={{ marginVertical: hp('1%') }} />
              ) : (
                <>
                  <Text style={styles.statNumber}>{performanceStats?.correct_answers || 0}</Text>
                  <Text style={styles.statChangePos}>
                    ↑ {Math.floor((performanceStats?.correct_answers || 0) * 0.1)} {STRINGS.HOME_MORE_THAN_LAST_WEEK}
                  </Text>
                </>
              )}
            </View>

            <View style={styles.statCard}>
              <View style={styles.statIconHeader}>
                <Image source={require('../../assets/homescreen-icons/x_circle.png')} style={styles.statIconSmall} />
              </View>
              <Text style={styles.statLabel}>{STRINGS.HOME_WRONG_ANSWERS}</Text>
              {isLoading ? (
                <ActivityIndicator size="small" color="#5B61B9" style={{ marginVertical: hp('1%') }} />
              ) : (
                <>
                  <Text style={styles.statNumber}>{performanceStats?.wrong_answers || 0}</Text>
                  <Text style={styles.statChangeNeg}>
                    ↓ {Math.floor((performanceStats?.wrong_answers || 0) * 0.05)} {STRINGS.HOME_LESS_THAN_LAST_WEEK}
                  </Text>
                </>
              )}
            </View>
          </View>

          <View style={styles.examsHeader}>
            <Text style={styles.sectionTitle}>{STRINGS.HOME_EXAMS}</Text>
            <TouchableOpacity onPress={() => navigation.navigate(STACK.EXAM_CATEGORY_SCREEN)}>
              <Text style={styles.seeAllText}>{STRINGS.HOME_SEE_ALL}</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {examsData.map((exam) => (
              <View key={exam.id} style={styles.examCard}>
                <View style={styles.examImageContainer}>
                  <Image source={exam.img} style={styles.examImage} />
                  <TouchableOpacity style={styles.floatingBookmark}>
                    <Image source={require('../../assets/homescreen-icons/bookmark.png')} style={styles.bookmarkIconSmall} />
                  </TouchableOpacity>
                </View>
                <View style={styles.examCardContent}>
                  <View style={styles.examBadge}><Text style={styles.examBadgeText}>{STRINGS.HOME_EXAM_BADGE}</Text></View>
                  <Text style={styles.examTitle}>{exam.id}</Text>
                  <Text style={styles.examDesc}>{exam.desc}</Text>
                  <View style={styles.examInfoRow}>
                    <View style={styles.infoItem}>
                      <Image source={require('../../assets/homescreen-icons/time.png')} style={styles.miniIcon} />
                      <Text style={styles.examInfoText}>{exam.time}</Text>
                    </View>
                    <View style={styles.infoItem}>
                      <Image source={require('../../assets/homescreen-icons/question.png')} style={styles.miniIcon} />
                      <Text style={styles.examInfoText}>{exam.ques}</Text>
                    </View>
                    <TouchableOpacity style={styles.viewButton}>
                        <Text style={styles.viewText}>{STRINGS.HOME_VIEW}</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.exploreHeader}>
            <Text style={styles.sectionTitle}>{STRINGS.HOME_EXPLORE_TOPICS}</Text>
            <TouchableOpacity onPress={() => navigation.navigate(STACK.EXAM_SCREEN_NEW)}>
              <Text style={styles.seeAllText}>{STRINGS.HOME_SEE_ALL}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.coursesGrid}>
            {coursesData.map((course, idx) => (
              <View key={idx} style={styles.courseCard}>
                <View style={styles.courseTopRow}>
                  <View style={styles.courseBadgeContainer}>
                    <View style={styles.courseBadge}><Text style={styles.courseBadgeText}>{STRINGS.HOME_COURSE_BADGE}</Text></View>
                    {course.isNew && <View style={styles.newDot}><Text style={styles.newDotText}>{STRINGS.HOME_NEW_BADGE}</Text></View>}
                  </View>
                  <TouchableOpacity>
                    <Image source={require('../../assets/homescreen-icons/bookmark.png')} style={styles.bookmarkIconCourse} />
                  </TouchableOpacity>
                </View>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.courseDesc}>{course.desc}</Text>
                <View style={styles.courseBottomRow}>
                  <View style={styles.infoItem}>
                    <Image source={require('../../assets/homescreen-icons/time.png')} style={styles.miniIcon} />
                    <Text style={styles.courseTime}>{course.time}</Text>
                  </View>
                  <TouchableOpacity style={styles.courseViewBtn}>
                      <Text style={styles.courseViewText}>{STRINGS.HOME_VIEW}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

// Styles remain the same...
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  mainWrapper: { flex: 1 },
  scrollContent: { padding: wp('5%'), paddingBottom: hp('12%') },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: hp('2.5%'), alignItems: 'center' },
  welcomeText: { fontSize: wp('3.5%'), color: '#6B7280', fontWeight: '500' },
  userName: { fontSize: wp('6%'), fontWeight: '800', color: '#111827' },
  premiumButton: { flexDirection: 'row', backgroundColor: '#EEF2FF', paddingVertical: hp('0.8%'), paddingHorizontal: wp('2.5%'), borderRadius: wp('2%'), alignItems: 'center' },
  premiumIcon: { width: wp('4%'), height: wp('4%'), marginRight: wp('1.5%') },
  premiumText: { color: '#5B61B9', fontWeight: '700', fontSize: wp('3%') },
  searchContainer: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: wp('3%'), height: hp('5.5%'), paddingHorizontal: wp('4%'), marginBottom: hp('3%'), borderWidth: 1, borderColor: '#F3F4F6', alignItems: 'center', elevation: 2 },
  searchIcon: { width: wp('4%'), height: wp('4%'), marginRight: wp('3%'), tintColor: '#5B61B9', resizeMode: 'contain' },
  searchInput: { flex: 1, fontSize: wp('3.2%'), color: '#111827', paddingVertical: 0 },
  sectionTitle: { fontSize: wp('4.5%'), fontWeight: '800', color: '#111827', marginBottom: hp('1.2%') },
  topicsCard: { backgroundColor: '#5B61B9', borderRadius: wp('4%'), padding: wp('4%'), marginBottom: hp('2.5%') },
  topicsHeader: { color: '#FFF', fontWeight: '700', fontSize: wp('3.8%'), marginBottom: hp('1%') },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginBottom: hp('1.5%') },
  progressBarContainer: { flex: 1, height: hp('0.6%'), backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: wp('1%'), marginRight: wp('3%') },
  progressBar: { height: '100%', backgroundColor: '#FFF', borderRadius: wp('1%') },
  topicsPercentage: { color: '#FFF', fontSize: wp('3%'), fontWeight: '600' },
  remainingTitle: { color: '#FFF', fontSize: wp('3%'), fontWeight: '500', marginBottom: hp('1%') },
  modulesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: wp('2%') },
  moduleTag: { backgroundColor: '#FFF', borderRadius: wp('5%'), paddingHorizontal: wp('2.5%'), paddingVertical: hp('0.4%') },
  moduleText: { color: '#5B61B9', fontSize: wp('2.5%'), fontWeight: '700' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: hp('3.5%') },
  statCard: { backgroundColor: '#FFF', width: '48%', borderRadius: wp('3.5%'), padding: wp('3.5%'), borderWidth: 1, borderColor: '#F3F4F6' },
  statIconHeader: { marginBottom: hp('0.8%') },
  statIconSmall: { width: wp('4%'), height: wp('4%') },
  statLabel: { color: '#6B7280', fontSize: wp('3%'), fontWeight: '600' },
  statNumber: { fontSize: wp('7%'), fontWeight: '800', color: '#111827', marginVertical: hp('0.4%') },
  statChangePos: { color: '#10B981', fontSize: wp('2.5%'), fontWeight: '700' },
  statChangeNeg: { color: '#EF4444', fontSize: wp('2.5%'), fontWeight: '700' },
  examsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: hp('1.5%') },
  seeAllText: { color: '#5B61B9', fontWeight: '700', fontSize: wp('3.2%') },
  examCard: { width: wp('65%'), backgroundColor: '#FFF', borderRadius: wp('4%'), marginRight: wp('4%'), overflow: 'hidden', borderWidth: 1, borderColor: '#F3F4F6' },
  examImageContainer: { position: 'relative', width: '100%', height: hp('15%') },
  examImage: { width: '100%', height: '100%' },
  floatingBookmark: { position: 'absolute', top: hp('1.2%'), right: wp('3%'), backgroundColor: '#FFFFFF', padding: wp('1.5%'), borderRadius: wp('1.8%'), elevation: 2 },
  bookmarkIconSmall: { width: wp('3.5%'), height: wp('3.5%'), tintColor: '#5B61B9', resizeMode: 'contain' },
  examCardContent: { padding: wp('3.5%') },
  examBadge: { backgroundColor: '#F3F4F6', alignSelf: 'flex-start', paddingHorizontal: wp('2.5%'), paddingVertical: hp('0.3%'), borderRadius: wp('3.5%'), marginBottom: hp('0.8%') },
  examBadgeText: { color: '#6B7280', fontWeight: '700', fontSize: wp('2.5%') },
  examTitle: { fontSize: wp('4.2%'), fontWeight: '800', color: '#111827', marginBottom: hp('0.4%') },
  examDesc: { color: '#6B7280', fontSize: wp('3%'), lineHeight: hp('1.8%'), marginBottom: hp('1.5%') },
  examInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: wp('1.2%') },
  miniIcon: { width: wp('3.2%'), height: wp('3.2%'), tintColor: '#9CA3AF', resizeMode: 'contain' },
  examInfoText: { color: '#9CA3AF', fontSize: wp('2.8%'), fontWeight: '600' },
  viewButton: { backgroundColor: '#5B61B9', paddingHorizontal: wp('4.5%'), paddingVertical: hp('0.7%'), borderRadius: wp('4%') },
  viewText: { color: '#FFF', fontWeight: '700', fontSize: wp('2.8%') },
  exploreHeader: { flexDirection: 'row', justifyContent: 'space-between', marginTop: hp('3%'), marginBottom: hp('1.5%') },
  coursesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  courseCard: { width: '48%', backgroundColor: '#FFFFFF', borderRadius: wp('3.5%'), padding: wp('3.5%'), marginBottom: hp('1.8%'), borderWidth: 1, borderColor: '#F3F4F6' },
  courseTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: hp('0.8%') },
  courseBadgeContainer: { flexDirection: 'row', gap: wp('1.5%') },
  courseBadge: { backgroundColor: '#EEF0FF', paddingHorizontal: wp('2.2%'), paddingVertical: hp('0.3%'), borderRadius: wp('3.5%') },
  courseBadgeText: { color: '#5B61B9', fontSize: wp('2.3%'), fontWeight: '700' },
  newDot: { backgroundColor: '#6CCF8E', paddingHorizontal: wp('1.8%'), borderRadius: wp('2.5%'), justifyContent: 'center' },
  newDotText: { color: '#FFF', fontSize: wp('2%'), fontWeight: '800' },
  bookmarkIconCourse: { width: wp('4%'), height: wp('4%'), tintColor: '#5B61B9', resizeMode: 'contain' },
  courseTitle: { fontSize: wp('3.8%'), fontWeight: '800', color: '#111827', marginTop: hp('0.8%') },
  courseDesc: { fontSize: wp('2.8%'), color: '#6B7280', marginVertical: hp('0.8%'), lineHeight: hp('1.7%') },
  courseBottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: hp('0.8%') },
  courseTime: { fontSize: wp('2.6%'), color: '#9CA3AF', fontWeight: '600' },
  courseViewBtn: { backgroundColor: '#5B61B9', paddingHorizontal: wp('3.5%'), paddingVertical: hp('0.5%'), borderRadius: wp('3.5%') },
  courseViewText: { color: '#FFF', fontSize: wp('2.6%'), fontWeight: '700' },
});

export default HomeScreen;
