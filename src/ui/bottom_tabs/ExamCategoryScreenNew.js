import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// MedFellows Utilities
import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import * as session from '../../utils/session';

const ExamCategoryScreen = ({ navigation }) => {
  const [exams, setExams] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      if (data?.id) {
        fetchCategories(data.id);
      } else {
        setIsLoading(false);
      }
    });
  }, []);

  const fetchCategories = async (customerId) => {
    try {
      const response = await authRequest(
        apiPaths.CATEGORY,
        { customer_id: customerId },
        true,
        false
      );

      if (response?.status === 1 && response?.result) {
        const mappedCategories = response.result.map(cat => ({
          id: cat.id,
          title: cat.categoryName || cat.name,
          description: cat.description || `Prepare for ${cat.categoryName || cat.name} exam`,
          duration: cat.duration || '60 min',
          questions: `${cat.questionCount || 50} ${STRINGS.QUESTIONS_TEXT}`,
          isBookmarked: false,
          mainImage: require('../../assets/homescreen-icons/med.png')
        }));
        setExams(mappedCategories);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleBookmark = (id) => {
    setExams((prevExams) =>
      prevExams.map((exam) =>
        exam.id === id ? { ...exam, isBookmarked: !exam.isBookmarked } : exam
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>{STRINGS.EXAM_CAT_TITLE}</Text>
            <Text style={styles.subtitle}>{STRINGS.EXAM_CAT_SUBTITLE}</Text>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#5B61B9" />
              <Text style={styles.loadingText}>{STRINGS.LOADING || 'Loading categories...'}</Text>
            </View>
          ) : exams.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Image
                source={require('../../assets/homescreen-icons/med.png')}
                style={styles.emptyIcon}
              />
              <Text style={styles.emptyTitle}>{STRINGS.NO_CATEGORIES_TITLE || 'No Categories Available'}</Text>
              <Text style={styles.emptyText}>{STRINGS.NO_CATEGORIES_DESC || 'Check back later for exam categories'}</Text>
            </View>
          ) : (
            exams.map((exam) => (
              <View key={exam.id} style={styles.card}>
              <View style={styles.imageContainer}>
                <Image source={exam.mainImage} style={styles.mainImage} />
                <TouchableOpacity
                  style={styles.bookmarkContainer}
                  onPress={() => toggleBookmark(exam.id)}
                >
                  <Image
                    source={
                      exam.isBookmarked
                        ? require('../../assets/homescreen-icons/bookmark_selected.png')
                        : require('../../assets/homescreen-icons/bookmark.png')
                    }
                    style={styles.bookmarkIcon}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.examLabelContainer}>
                  <Text style={styles.examLabel}>{STRINGS.EXAM_LABEL_TAG}</Text>
                </View>

                <Text style={styles.examTitle}>{exam.title}</Text>
                <Text style={styles.examDescription}>{exam.description}</Text>

                <View style={styles.footerRow}>
                  <View style={styles.infoGroup}>
                    <View style={styles.infoItem}>
                      <Image source={require('../../assets/homescreen-icons/time.png')} style={styles.infoIcon} />
                      <Text style={styles.infoText}>{exam.duration}</Text>
                    </View>
                    <View style={styles.infoItem}>
                      <Image source={require('../../assets/homescreen-icons/question.png')} style={styles.infoIcon} />
                      <Text style={styles.infoText}>{exam.questions}</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.reviewButton}
                    onPress={() => navigation.navigate(STACK.SPECIFIC_EXAM_CATEGORY_SCREEN, {
                      categoryId: exam.id,
                      categoryName: exam.title
                    })}
                  >
                    <Text style={styles.reviewText}>{STRINGS.REVIEW_BTN}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    backgroundColor: '#5B61B9',
    paddingTop: hp('2.5%'),
    paddingBottom: hp('2.5%'),
    paddingHorizontal: wp('6%'),
  },
  headerTextContainer: { marginLeft: wp('0%') },
  title: { color: '#FFFFFF', fontSize: wp('4.8%'), fontWeight: '700'},
  subtitle: { color: '#E5E7EB', fontSize: wp('3.2%'), marginTop: hp('0.8%'), lineHeight: hp('2.2%') },
  scrollContent: {
    paddingHorizontal: wp('5%'),
    paddingTop: hp('2.5%'),
    paddingBottom: hp('15%')
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: wp('4%'),
    marginBottom: hp('3%'),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 3,
  },
  imageContainer: { position: 'relative', width: '100%', height: hp('20%') },
  mainImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  bookmarkContainer: {
    position: 'absolute',
    top: hp('1.5%'),
    right: wp('3.5%'),
    backgroundColor: '#fff',
    padding: wp('2%'),
    borderRadius: wp('2%'),
  },
  bookmarkIcon: { width: wp('4%'), height: wp('4%'), resizeMode: 'contain' },
  cardBody: { padding: wp('4.5%') },
  examLabelContainer: {
    backgroundColor: '#EEF0FF',
    alignSelf: 'flex-start',
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.4%'),
    borderRadius: wp('4%'),
    marginBottom: hp('1.2%'),
  },
  examLabel: { fontSize: wp('2.8%'), color: '#5B61B9', fontWeight: '700' },
  examTitle: { fontSize: wp('4.5%'), fontWeight: '600', color: '#111827', marginBottom: hp('0.5%') },
  examDescription: { fontSize: wp('3.4%'), color: '#6B7280', lineHeight: hp('2.2%'), marginBottom: hp('2%') },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hp('0.5%'),
  },
  infoGroup: { flexDirection: 'row', gap: wp('4%') },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: wp('1.5%') },
  infoIcon: { width: wp('3.5%'), height: wp('3.5%'), tintColor: '#9CA3AF', resizeMode: 'contain' },
  infoText: { fontSize: wp('3.2%'), color: '#9CA3AF', fontWeight: '600' },
  reviewButton: {
    backgroundColor: '#5B61B9',
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('0.8%'),
    borderRadius: wp('5%'),
  },
  reviewText: { color: '#fff', fontSize: wp('3%'), fontWeight: '700' },
  loadingContainer: {
    marginTop: hp('10%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: hp('2%'),
    color: '#6B7280',
    fontSize: wp('3.5%'),
    fontWeight: '500',
  },
  emptyContainer: {
    marginTop: hp('10%'),
    alignItems: 'center',
    paddingHorizontal: wp('10%'),
  },
  emptyIcon: {
    width: wp('20%'),
    height: wp('20%'),
    tintColor: '#D1D5DB',
    marginBottom: hp('2%'),
    resizeMode: 'contain',
  },
  emptyTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    color: '#111827',
    marginBottom: hp('1%'),
    textAlign: 'center',
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: wp('3.5%'),
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: hp('2.5%'),
  },
});

export default ExamCategoryScreen;