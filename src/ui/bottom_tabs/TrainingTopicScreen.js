import {
  View,
  Text,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
  FlatList,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { getHeightWidth, getStringMessage, printLog } from '../../utils/utility';
import { colors, fontSize, fonts } from '../../utils/theme';
import commonStyle from '../../styles/commonStyles';
import Header from '../../components/Header';
import { commonString } from '../../utils/commonStrings';
import styles from "../../styles/topicsStyle";
import imagePath from '../../utils/imagePath';
import Loader from '../../components/Loader';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import { STACK } from '../../utils/constants';
import * as session from '../../utils/session';
import CustomButtonRound from '../../components/CustomButtonRound';

var userData = {}

const TrainingTopicScreen = ({ navigation, route }) => {

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [topic, setTopic] = useState([]);
  const [leaveExamData, setLeaveExamData] = useState(null)

  const [isAPICallEnd, setAPICallEnd] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const subId = route.params?.subItem.id;
    printLog("Topics Params : ", route.params.subItem)
    getTopics();
  }, []);

  useEffect(() => {

    const unsubscribe = navigation.addListener('focus', () => {
      session.getPrefData(session.SESSION_NAME.DASHBOARD_QUIZ_DATA, (resType, response) => {
        // printLog("Create Exam Quiz Data : ", JSON.parse(response), true)
        if (response != undefined) {
          // printLog("Dashboard Exam Quiz Data : ", JSON.parse(response), true)
          setLeaveExamData(JSON.parse(response))
        }
      })
    });

    return unsubscribe
  }, [])

  const getTopics = () => {
    if (!isRefreshing && hasMore) {
      setIsRefreshing(true);

      const postBody = {
        perPage: 15,
        currentPage: currentPage,
        subjectId: route.params?.subItem.id,
      };

      printLog('TrainingTopicsApiRequest--->', postBody, true);

      authRequest(apiPaths.TOPICS, postBody, true, false)
        .then(response => {

          printLog('TrainingTopicsApiResponse--->', response, true);
          setIsRefreshing(false);
          setAPICallEnd(true)

          const newData = response.result.data?.topics

          if (newData?.length > 0) {
            setTopic([...topic, ...newData]);
            setCurrentPage(currentPage + 1);
          } else {
            setHasMore(false)
          }

        }).catch(e => {
          console.log(e.message);
          setAPICallEnd(true)
          setIsRefreshing(false);
        })
    }
  };

  function renderTopicItem({ item, index }) {
    return (
      <View>
        <TouchableOpacity onPress={() =>
          // navigation.navigate('TrainingQuizScreen',{
          // topicId: item.id,
          // topicName: item.topicName,
          // subItem: route.params.subItem,
          // currentIndex  : 0,
          // })
          navigation.navigate(STACK.TRAINING_QUESTION, {
            topicId: item.id,
            topicName: item.topicName,
            subItem: route.params.subItem,
          })
        }>
          <View style={styles.card_view}>
            <View style={styles.row}>
              <Image
                source={{ uri: route.params.subItem.subImage }}
                style={styles.item_image}
                resizeMode='contain'
              />

              <Text style={styles.item_text}>{item.topicName}</Text>

              <View style={styles.arrow_image_view}>
                <Image
                  source={imagePath.ic_back_card}
                  style={styles.image_arrow}
                />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>
      <View style={commonStyle.overlay}>
        <Loader isVisible={isRefreshing} />
      </View>
      <Header
        heading={getStringMessage('lbl_topics')}
        isShowBackButton={true}
        onBack={() => navigation.goBack()}
      />

      {
        leaveExamData != null ?
          <View style={[commonStyle.marginHorizontal, styles.resumeViewStyle]}>
            <Text style={[styles.resumeDescTextStyle, { flex: 8 }]}>{getStringMessage('lblResumeTopicQuiz').replace('##', `${leaveExamData.topicName}`)}</Text>
            <TouchableOpacity
              style={[styles.resumeBtnViewStyle, { flex: 2 }]}
              onPress={() => {
                navigation.navigate(STACK.TRAINING_QUIZ_SCREEN, {
                  topicId: leaveExamData.topicId,
                  topicName: leaveExamData.topicName,
                  subItem: null,
                  currentIndex: leaveExamData.currentIndex,
                  questions: leaveExamData.questions
                })
              }}
            >
              <Text style={styles.resumeBtnTextStyle}>{getStringMessage('lblResume')}</Text>
            </TouchableOpacity>
          </View>
          :
          null
      }

      {
        topic?.length > 0
          ?
          <FlatList
            style={commonStyle.marginHorizontal}
            data={topic}
            renderItem={({ item, index }) => renderTopicItem({ item, index })}
            keyExtractor={(item, index) => index.toString()}
            onEndReachedThreshold={0.5}
            onEndReached={() => getTopics()}
          />
          :
          (
            topic?.length == 0 && isAPICallEnd ?

              <View style={commonStyle.empty_view}>
                <Text style={commonStyle.text_empty_view}>
                  {getStringMessage('lbl_no_data_available')}
                </Text>
              </View>
              :
              null
          )
      }

      {
        topic.length > 0 ?
          <View style={[styles.searchContainerStyle, {}]}>
            <CustomButtonRound
              imageIcon={imagePath.ic_search}
              onPress={() =>
                navigation.navigate(STACK.TRAINING_TOPIC_QUESTION_SEARCH, { subItem: route.params.subItem })
              }
            />
          </View>
          :
          null
      }
    </SafeAreaView>
  );
}

export default TrainingTopicScreen