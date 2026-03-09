import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, TextInput, StatusBar, SafeAreaView, ActivityIndicator } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

// MedFellows Constants - Ensure STACK is imported
import { STACK } from '../../utils/constants';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';

const TopicsLibrary = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [topics, setTopics] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const iconMap = {
    health: require('../../assets/topicslibrary-icons/steth.png'),
    dentistry: require('../../assets/topicslibrary-icons/Tooth.png'),
    ortho: require('../../assets/topicslibrary-icons/ortho.png'),
    pediatric: require('../../assets/topicslibrary-icons/pediatric.png'),
    surgery: require('../../assets/topicslibrary-icons/Injection.png'),
    legal: require('../../assets/topicslibrary-icons/juris.png'),
    bioethics: require('../../assets/topicslibrary-icons/bioethics.png'),
    emergency: require('../../assets/topicslibrary-icons/Emergency.png'),
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      const response = await authRequest(
        apiPaths.TOPICS,
        {},
        true,
        false
      );

      if (response?.status === 1 && response?.result) {
        const mappedTopics = response.result.map(topic => ({
          id: topic.id,
          title: topic.topicName || topic.name,
          description: topic.description || `Study ${topic.topicName || topic.name}`,
          type: determineIconType(topic.topicName || topic.name),
          questionCount: topic.questionCount || 0
        }));
        setTopics(mappedTopics);
      }
    } catch (error) {
      console.error('Error fetching topics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const determineIconType = (topicName) => {
    const lowerName = topicName.toLowerCase();
    if (lowerName.includes('public') || lowerName.includes('health')) return 'health';
    if (lowerName.includes('conservative') || lowerName.includes('dentistry')) return 'dentistry';
    if (lowerName.includes('orthodontics') || lowerName.includes('ortho')) return 'ortho';
    if (lowerName.includes('pediatric') || lowerName.includes('children')) return 'pediatric';
    if (lowerName.includes('surgery')) return 'surgery';
    if (lowerName.includes('jurisprudence') || lowerName.includes('legal')) return 'legal';
    if (lowerName.includes('bioethics') || lowerName.includes('ethics')) return 'bioethics';
    if (lowerName.includes('emergency')) return 'emergency';
    return 'health'; // default
  };

  const filteredCategories = topics.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Helper function to handle row selection
  const handleCategoryPress = (category) => {
    navigation.navigate(STACK.QUESTION_OVERVIEW_SCREEN, {
      topicId: category.id,
      topicName: category.title
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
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
            <Text style={styles.title}>Topics Library</Text>
            <Text style={styles.subtitle}>Choose a topic to start practicing</Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchSection}>
          <View style={styles.searchContainer}>
            <Image
              source={require('../../assets/images/ic_search_new.png')}
              style={styles.smallIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Search by keyword or topic"
              placeholderTextColor="#5B61B9"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: hp('15%') }}
        >
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#5B61B9" />
              <Text style={styles.loadingText}>Loading topics...</Text>
            </View>
          ) : filteredCategories.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Image
                source={require('../../assets/topicslibrary-icons/steth.png')}
                style={styles.emptyIcon}
              />
              <Text style={styles.emptyTitle}>
                {searchQuery ? 'No topics found' : 'No Topics Available'}
              </Text>
              <Text style={styles.emptyText}>
                {searchQuery ? 'Try a different search term' : 'Topics will appear here when available'}
              </Text>
            </View>
          ) : (
            filteredCategories.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.sessionRow}
                activeOpacity={0.6}
                onPress={() => handleCategoryPress(item)}
              >
                <View style={styles.iconBox}>
                  <Image
                    source={iconMap[item.type]}
                    style={styles.typeIcon}
                  />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.sessionTitle}>{item.title}</Text>
                  <Text style={styles.sessionSub}>{item.description}</Text>
                </View>
                <Image
                  source={require('../../assets/myprofile-icons/right_arrow.png')}
                  style={styles.arrowIcon}
                />
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5B61B9',
    paddingTop: hp('2.5%'),
    paddingBottom: hp('2.5%'),
    paddingHorizontal: wp('6%'),
  },
  backBox: {
    width: wp('9.5%'),
    height: wp('9.5%'),
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: wp('2.5%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: { width: wp('4.5%'), height: wp('4.5%'), tintColor: '#fff', resizeMode: 'contain' },
  headerTextContainer: { marginLeft: wp('4%') },
  title: { fontSize: wp('4.8%'), fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: wp('3%'), color: '#E5E7EB', marginTop: hp('0.2%') },
  searchSection: { marginTop: hp('2%'), paddingHorizontal: wp('5%'), marginBottom: hp('1%') },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#EEF0FF',
    borderRadius: wp('3%'),
    alignItems: 'center',
    paddingHorizontal: wp('4%'),
    height: hp('6.5%'),
  },
  smallIcon: { width: wp('4.5%'), height: wp('4.5%'), marginRight: wp('3%'), tintColor: '#5B61B9' },
  input: { flex: 1, fontSize: wp('3.8%'), color: '#111827', fontWeight: '500' },
  content: { flex: 1, paddingHorizontal: wp('5%') },
  sessionRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: hp('2.2%'), borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  iconBox: {
    width: wp('12%'),
    height: wp('12%'),
    backgroundColor: '#EEF0FF',
    borderRadius: wp('3%'),
    justifyContent: 'center',
    alignItems: 'center'
  },
  typeIcon: { width: wp('6%'), height: wp('6%'), tintColor: '#5B61B9', resizeMode: 'contain' },
  textContainer: { flex: 1, marginLeft: wp('4.5%') },
  sessionTitle: { fontSize: wp('4.2%'), fontWeight: '700', color: '#111827' },
  sessionSub: { fontSize: wp('3.1%'), color: '#6B7280', marginTop: hp('0.3%') },
  arrowIcon: { width: wp('5%'), height: wp('5%'), tintColor: '#5B61B9', resizeMode: 'contain' },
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

export default TopicsLibrary;