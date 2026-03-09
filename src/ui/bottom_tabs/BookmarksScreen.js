import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import { STRINGS } from '../../utils/strings';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import * as session from '../../utils/session';

const BookmarksScreen = () => {
  const navigation = useNavigation();
  const [bookmarks, setBookmarks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => {
      setUserInfo(data);
      if (data?.id) {
        fetchBookmarks(data.id);
      } else {
        setIsLoading(false);
      }
    });
  }, []);

  const fetchBookmarks = async (customerId) => {
    try {
      const response = await authRequest(
        apiPaths.BOOKMARKS,
        { customer_id: customerId },
        true,
        false
      );

      if (response?.status === 1 && response?.result?.bookmarks) {
        setBookmarks(response.result.bookmarks);
      }
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveBookmark = async (questionId) => {
    try {
      const userId = userInfo?.id;
      if (!userId) return;

      Alert.alert(
        STRINGS.REMOVE_BOOKMARK_TITLE || 'Remove Bookmark',
        STRINGS.REMOVE_BOOKMARK_MESSAGE || 'Are you sure you want to remove this bookmark?',
        [
          { text: STRINGS.CANCEL || 'Cancel', style: 'cancel' },
          {
            text: STRINGS.REMOVE || 'Remove',
            style: 'destructive',
            onPress: async () => {
              const response = await authRequest(
                apiPaths.BOOKMARK_REMOVE,
                {
                  customer_id: userId,
                  question_id: questionId
                },
                true,
                false
              );

              if (response?.status === 1) {
                setBookmarks(prev => prev.filter(b => b.question_id !== questionId));
              } else {
                Alert.alert(STRINGS.ERROR || 'Error', STRINGS.BOOKMARK_REMOVE_FAILED || 'Failed to remove bookmark');
              }
            }
          }
        ]
      );
    } catch (error) {
      console.error('Error removing bookmark:', error);
      Alert.alert(STRINGS.ERROR || 'Error', STRINGS.BOOKMARK_REMOVE_FAILED || 'Failed to remove bookmark');
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBox} onPress={() => navigation.goBack()}>
          <Image source={require('../../assets/images/ic_back_arrow_white.png')} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{STRINGS.BOOKMARKS_TITLE}</Text>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: hp('15%'), paddingTop: hp('2%') }}
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#5B61B9" />
            <Text style={styles.loadingText}>{STRINGS.LOADING || 'Loading bookmarks...'}</Text>
          </View>
        ) : bookmarks.length > 0 ? (
          bookmarks.map((item, index) => (
            <View key={item.bookmark_id || index} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.numberBadge}>
                  <Text style={styles.numberText}>{String(index + 1).padStart(2, '0')}</Text>
                </View>

                <TouchableOpacity
                  style={styles.bookmarkBadge}
                  onPress={() => handleRemoveBookmark(item.question_id)}
                >
                  <Image
                    source={require('../../assets/homescreen-icons/bookmark_selected.png')}
                    style={styles.bookmarkIcon}
                  />
                </TouchableOpacity>
              </View>

              <Text style={styles.questionText}>{item.question}</Text>

              {item.explanation && (
                <Text style={styles.explanationText}>{item.explanation}</Text>
              )}

              {item.bookmarked_at && (
                <Text style={styles.dateText}>
                  {STRINGS.SAVED_ON || 'Saved on'} {new Date(item.bookmarked_at).toLocaleDateString()}
                </Text>
              )}
            </View>
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Image
              source={require('../../assets/homescreen-icons/bookmark.png')}
              style={styles.emptyIcon}
            />
            <Text style={styles.emptyTitle}>{STRINGS.NO_BOOKMARKS_TITLE || 'No Bookmarks Yet'}</Text>
            <Text style={styles.emptyText}>{STRINGS.EMPTY_BOOKMARKS || 'Bookmark questions to save them for later review'}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FD' },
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
  backIcon: { width: wp('4.5%'), height: wp('4.5%'), resizeMode: 'contain' },
  headerTitle: { fontSize: wp('5.2%'), fontWeight: '700', color: '#fff', marginLeft: wp('4%') },
  content: { flex: 1, paddingHorizontal: wp('5%') },
  card: { backgroundColor: '#fff', borderRadius: wp('4%'), padding: wp('5%'), marginBottom: hp('2.5%'), elevation: 1 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: hp('1.5%'), alignItems: 'center' },
  numberBadge: { backgroundColor: '#EEF0FF', width: wp('10%'), height: wp('10%'), borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  numberText: { color: '#5B61B9', fontWeight: '800', fontSize: wp('3.6%') },
  bookmarkBadge: { backgroundColor: '#EEF0FF', width: wp('10%'), height: wp('10%'), borderRadius: wp('2%'), justifyContent: 'center', alignItems: 'center' },
  bookmarkIcon: { width: wp('5.5%'), height: wp('5.5%'), resizeMode: 'contain', tintColor: '#5B61B9' },
  questionText: { fontSize: wp('4.1%'), color: '#111827', fontWeight: '700', lineHeight: hp('2.8%') },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: hp('2%') },
  tagBadge: { backgroundColor: '#F3F4F6', paddingHorizontal: wp('3.5%'), paddingVertical: hp('0.6%'), borderRadius: wp('1.5%'), marginRight: wp('2%'), marginBottom: hp('1%') },
  tagBadgeText: { fontSize: wp('2.8%'), color: '#4B5563', fontWeight: '700' },
  loadingContainer: { marginTop: hp('10%'), alignItems: 'center' },
  loadingText: { marginTop: hp('2%'), color: '#6B7280', fontSize: wp('3.5%'), fontWeight: '500' },
  emptyContainer: { marginTop: hp('10%'), alignItems: 'center', paddingHorizontal: wp('10%') },
  emptyIcon: { width: wp('20%'), height: wp('20%'), tintColor: '#D1D5DB', marginBottom: hp('2%'), resizeMode: 'contain' },
  emptyTitle: { fontSize: wp('5%'), fontWeight: '700', color: '#111827', marginBottom: hp('1%'), textAlign: 'center' },
  emptyText: { color: '#9CA3AF', fontSize: wp('3.5%'), fontWeight: '500', textAlign: 'center', lineHeight: hp('2.5%') },
  explanationText: { fontSize: wp('3.2%'), color: '#6B7280', marginTop: hp('1%'), lineHeight: hp('2%') },
  dateText: { fontSize: wp('2.8%'), color: '#9CA3AF', fontStyle: 'italic', marginTop: hp('1%') }
});

export default BookmarksScreen;