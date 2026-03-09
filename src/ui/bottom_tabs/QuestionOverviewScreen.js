import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  SafeAreaView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

// MedFellows Utilities & Strings
import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import * as session from '../../utils/session';

const QuestionOverviewScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [bookmarks, setBookmarks] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [userInfo, setUserInfo] = useState(null);

  // Filtry zlokalizowane
  const availableFilters = [
    STRINGS?.TAG_CARDIOLOGY || "Cardiology",
    STRINGS?.TAG_ECG || "ECG",
    STRINGS?.TAG_EMERGENCY || "Emergency",
    STRINGS?.TAG_DIAGNOSIS || "Diagnosis",
    STRINGS?.TAG_NEUROLOGY || "Neurology",
    STRINGS?.TAG_PUBLIC_HEALTH || "Public Health"
  ];

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      setUserInfo(data);
      if (data?.id) {
        fetchQuestions(data.id);
      } else {
        setIsLoading(false);
      }
    });
  }, []);

  const fetchQuestions = async (customerId) => {
    try {
      const response = await authRequest(
        apiPaths.TOPIC_ALL_QUESTION_SEARCH,
        { customer_id: customerId },
        true,
        false
      );

      if (response?.status === 1 && response?.result) {
        const mappedQuestions = response.result.map((q, index) => ({
          id: q.questionId || q.id || String(index + 1).padStart(2, '0'),
          question: q.question,
          tags: q.tags || [],
          questionId: q.questionId || q.id
        }));
        setQuestions(mappedQuestions);
        setAllQuestions(mappedQuestions);
      }
    } catch (error) {
      console.error('Error fetching questions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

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

  const handleCardPress = (item) => {
    navigation.navigate(STACK.QUESTION_SCREEN_NEW, {
      questionData: item
    });
  };

  const filteredQuestions = allQuestions.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => item.tags && item.tags.includes(tag));
    return matchesSearch && matchesTags;
  });

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={() => {
        setIsFilterVisible(false);
        Keyboard.dismiss();
      }}>
        <View style={{ flex: 1 }}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backBox} onPress={() => navigation.goBack()}>
              <Image source={require('../../assets/images/ic_back_arrow_white.png')} style={styles.backIcon} />
            </TouchableOpacity>
            <View style={styles.headerTextContainer}>
              <Text style={styles.title}>{STRINGS?.OVERVIEW_TITLE || "Overview"}</Text>
              <Text style={styles.subtitle}>{STRINGS?.OVERVIEW_SUBTITLE || ""}</Text>
            </View>
          </View>

          <View style={styles.searchWrapper}>
            <View style={[styles.filterCard, isFilterVisible && styles.filterCardActive]}>
              <View style={styles.searchContainer}>
                <Image source={require('../../assets/images/ic_search_new.png')} style={styles.searchIcon} />
                <TextInput
                  style={styles.input}
                  placeholder={STRINGS?.SEARCH_BY_KEYWORD || "Search..."}
                  placeholderTextColor="#5B61B9"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  onFocus={() => setIsFilterVisible(true)}
                />
                <TouchableOpacity onPress={() => setIsFilterVisible(!isFilterVisible)}>
                  <Image source={require('../../assets/images/filter.png')} style={styles.filterIcon} />
                </TouchableOpacity>
              </View>

              {isFilterVisible && (
                <View style={styles.dropdownWrapper}>
                  <View style={styles.dividerFull} />
                  <ScrollView style={styles.checkboxList} showsVerticalScrollIndicator={true} nestedScrollEnabled={true}>
                    {availableFilters.map((tag) => (
                      <TouchableOpacity key={tag} style={styles.checkboxRow} onPress={() => toggleTag(tag)}>
                        <View style={[styles.checkbox, selectedTags.includes(tag) && styles.checkboxChecked]}>
                          {selectedTags.includes(tag) && <Text style={styles.checkText}>✓</Text>}
                        </View>
                        <Text style={styles.checkboxLabel}>{tag}</Text>
                      </TouchableOpacity>
                    ))}
                    <TouchableOpacity onPress={() => setSelectedTags([])}>
                      <Text style={styles.clearAllText}>{STRINGS?.CLEAR_ALL || "Clear All"}</Text>
                    </TouchableOpacity>
                  </ScrollView>
                </View>
              )}
            </View>
          </View>

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: hp('12%'), paddingTop: hp('1.5%') }}
          >
            {isLoading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#5B61B9" />
                <Text style={styles.loadingText}>{STRINGS?.LOADING || 'Loading questions...'}</Text>
              </View>
            ) : filteredQuestions.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Image
                  source={require('../../assets/homescreen-icons/question.png')}
                  style={styles.emptyIcon}
                />
                <Text style={styles.emptyTitle}>
                  {searchQuery || selectedTags.length > 0 ? 'No Questions Found' : 'No Questions Available'}
                </Text>
                <Text style={styles.emptyText}>
                  {searchQuery || selectedTags.length > 0
                    ? 'Try adjusting your search or filters'
                    : 'Questions will appear here when available'}
                </Text>
              </View>
            ) : (
              filteredQuestions.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.card}
                  activeOpacity={0.7}
                  onPress={() => handleCardPress(item)}
                >
                  <View style={styles.cardHeader}>
                    <View style={styles.numberBadge}>
                      <Text style={styles.numberText}>{item.id}</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.bookmarkBadge}
                      onPress={() => toggleBookmark(item.questionId)}
                    >
                      <Image
                        source={
                          bookmarks[item.questionId]
                            ? require('../../assets/homescreen-icons/bookmark_selected.png')
                            : require('../../assets/homescreen-icons/bookmark.png')
                        }
                        style={styles.bookmarkIcon}
                      />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.questionText}>{item.question}</Text>

                  <View style={styles.tagRow}>
                    {item.tags && item.tags.map((t, i) => (
                      <View key={i} style={styles.tagBadge}>
                        <Text style={styles.tagBadgeText}>{t}</Text>
                      </View>
                    ))}
                  </View>
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

// Styles remain the same...
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FD' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#5B61B9', paddingTop: hp('2.5%'), paddingBottom: hp('2.5%'), paddingHorizontal: wp('6%') },
  backBox: { width: wp('9%'), height: wp('9%'), backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  backIcon: { width: wp('4.5%'), height: wp('4.5%'), resizeMode: 'contain' },
  headerTextContainer: { marginLeft: wp('4%') },
  title: { fontSize: wp('4.8%'), fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: wp('3%'), color: '#E5E7EB', marginTop: hp('0.2%') },
  searchWrapper: { backgroundColor: '#fff', paddingBottom: hp('1.5%') },
  filterCard: { backgroundColor: '#EEF0FF', marginHorizontal: wp('5%'), marginTop: hp('2%'), borderRadius: wp('3%'), paddingHorizontal: wp('4%'), paddingVertical: hp('1%'), borderWidth: 1, borderColor: 'transparent' },
  filterCardActive: { backgroundColor: '#EEF0FF', borderColor: '#C0C4E3', elevation: 3 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', height: hp('5%') },
  searchIcon: { width: wp('4.5%'), height: wp('4.5%'), marginRight: wp('3%'), tintColor: '#5B61B9' },
  filterIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#5B61B9' },
  input: { flex: 1, fontSize: wp('3.6%'), color: '#000', fontWeight: '500' },
  dropdownWrapper: { marginTop: hp('1%') },
  dividerFull: { height: 1, backgroundColor: '#E5E7EB', marginVertical: hp('1%') },
  checkboxList: { maxHeight: hp('22%') },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: hp('1.5%') },
  checkbox: { width: wp('5.5%'), height: wp('5.5%'), borderWidth: 2, borderColor: '#5B61B9', borderRadius: wp('1%'), marginRight: wp('3.5%'), justifyContent: 'center', alignItems: 'center' },
  checkboxChecked: { backgroundColor: '#5B61B9' },
  checkText: { color: '#fff', fontSize: wp('3.2%'), fontWeight: 'bold' },
  checkboxLabel: { fontSize: wp('3.8%'), color: '#1F2937', fontWeight: '600' },
  clearAllText: { color: '#5B61B9', textDecorationLine: 'underline', marginTop: hp('1%'), fontWeight: '700' },
  content: { flex: 1, paddingHorizontal: wp('5%') },
  card: { backgroundColor: '#fff', borderRadius: wp('4%'), padding: wp('5%'), marginBottom: hp('2.5%'), elevation: 1 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: hp('1.5%'), alignItems: 'center' },
  numberBadge: { backgroundColor: '#EEF0FF', width: wp('10%'), height: wp('10%'), borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  numberText: { color: '#5B61B9', fontWeight: '800', fontSize: wp('3.6%') },
  bookmarkBadge: { backgroundColor: '#EEF0FF', width: wp('10%'), height: wp('10%'), borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  bookmarkIcon: { width: wp('5.5%'), height: wp('5.5%'), resizeMode: 'contain' },
  questionText: { fontSize: wp('4%'), color: '#111827', fontWeight: '700', lineHeight: hp('2.8%') },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: hp('2%') },
  tagBadge: { backgroundColor: '#F3F4F6', paddingHorizontal: wp('3.5%'), paddingVertical: hp('0.6%'), borderRadius: wp('1.5%'), marginRight: wp('2%'), marginBottom: hp('1%') },
  tagBadgeText: { fontSize: wp('2.8%'), color: '#4B5563', fontWeight: '700' },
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

export default QuestionOverviewScreen;