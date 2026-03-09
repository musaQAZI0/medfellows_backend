import {
  View,
  Text,
  FlatList,
  ScrollView,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import imagePath from '../../utils/imagePath';
import { commonString } from '../../utils/commonStrings';
import { colors } from '../../utils/theme';
import CustomDialog from '../../components/CustomDialog';
import { getHeightWidth, getStringMessage, printLog } from "../../utils/utility";
import Header from "../../components/Header";
import styles from "../../styles/subjectsStyle";
import commonStyle from "../../styles/commonStyles"
import Loader from '../../components/Loader';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import * as session from '../../utils/session';
import { STACK } from '../../utils/constants';

var userData = {}

const TrainingSubjectsScreen = ({ navigation, route }) => {

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [subject, setSubject] = useState([]);
  const [isDataAvailable, setIsDataAvailable] = useState(true);
  const [leaveExamData, setLeaveExamData] = useState(null)

  const [isAPICallEnd, setAPICallEnd] = useState(false);

  //Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, data) => {
      if (data) {
        printLog('USERDATA', data, true);
        userData = data
        // const {catId} = route.params;
        // const c = route.params.catId;
        printLog('CATID ::::', route.params.catId, false);
        getSubjects();
      }
    });
  }, []);

  useEffect(() => {

    const unsubscribe = navigation.addListener('focus', () => {
      session.getPrefData(session.SESSION_NAME.DASHBOARD_QUIZ_DATA, (resType, response) => {
        // printLog("Create Exam Quiz Data : ", JSON.parse(response), true)
        if (response != undefined) {
          printLog("Exam Quiz Data : ", JSON.parse(response), true)
          setLeaveExamData(JSON.parse(response))
        }
      })
    });

    return unsubscribe
  }, [])

  const getSubjects = () => {

    if (!isRefreshing && hasMore) {
      setIsRefreshing(true);

      console.log(isRefreshing);

      const postBody = {
        userId: userData.id,
        perPage: 20,
        currentPage: currentPage,
        categoryId: route.params.catId,
      };
      console.log('subjectDashboardApiRequest--->', postBody);

      authRequest(apiPaths.TRAINING_SUBJECTS, postBody, true, false)
        .then(response => {

          printLog('subjectDashboardApiResponse--->', response, true);
          setIsRefreshing(false);
          setAPICallEnd(true);

          const newData = response.result

          if (newData?.length > 0) {

            setSubject([...subject, ...newData]);
            setCurrentPage(currentPage + 1);

          } else {
            setHasMore(false)
          }
        },
        ).catch(e => {
          printLog('', e, false);
          setAPICallEnd(true)
          setIsRefreshing(false);
        })
    }
  };

  function renderSubjectItem({ item, index }) {
    printLog("Subscribe : ", item.isSubscribed == '1' ? item.subjectName : null, true)
    return (
      <View style={{ backgroundColor: colors.light_purple }}>
        <TouchableOpacity
          style={[styles.card_view, {}]}
          onPress={() => navigation.navigate(STACK.TRAINING_TOPICS, { subItem: item })}>
          <View style={[styles.item_image_view, { flex: 6, }]}>
            {
              item.subImage ?
                <Image
                  source={{ uri: item.subImage }}
                  style={styles.item_image}
                  resizeMode="contain"
                />
                :
                <View style={styles.item_image} />
            }
          </View>
          <Text style={[styles.item_text, { flex: 4, }]}>{item.subjectName}</Text>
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
        heading={getStringMessage('lbl_header_subjects')}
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
        isDataAvailable ?
          <FlatList
            style={styles.item_view}
            data={subject}
            renderItem={({ item, index }) =>
              renderSubjectItem({ item, index })
            }
            keyExtractor={(item, index) => index.toString()}
            numColumns={2}
            horizontal={false}
            onEndReachedThreshold={0.1}
            onEndReached={() => getSubjects()}
          />
          :
          (
            subject.length == 0 && isAPICallEnd ?

              <View style={commonStyle.empty_view}>
                <Text style={commonStyle.text_empty_view}>
                  {getStringMessage('lbl_no_data_available')}
                </Text>
              </View>
              :
              null
          )
      }
    </SafeAreaView>
  );
}

export default TrainingSubjectsScreen