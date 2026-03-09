import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  SectionList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  FlatList,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { fontSize, fonts, colors, fontWeight } from '../../utils/theme';
import { dateFormat, getDate, getDateTime, getDateTimeWithFormat, getHeightWidth, getMonthNameFromDate, getPercentage, getStringMessage, printLog, showAlert } from '../../utils/utility';
import { commonString, stack } from '../../utils/commonStrings';
import commonStyle from '../../styles/commonStyles';
import Header from '../../components/Header';
import styles from '../../styles/examStyle';
import imagePath from '../../utils/imagePath';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import * as session from '../../utils/session';
import Loader from '../../components/Loader';
import authGetRequest from '../../api/authGetRequest';
import { useFocusEffect } from '@react-navigation/native';
import { STACK } from '../../utils/constants';
import CustomButton from '../../components/CustomButton';
import { heightPercentageToDP, widthPercentageToDP } from '../../utils/ResponsiveScreen';

var userData = {};

const ExamsScreen = ({ navigation }) => {
  const [examArray, setExamArray] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isDataAvailable, setIsDataAvailable] = useState(true);
  const [leaveExamData, setLeaveExamData] = useState(null)
  const [wrongAnsLeaveExamData, setWrongAnsLeaveExamData] = useState(null)

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
      printLog('userInfoo--->', response, true);
      userData = response;
      getExams(response.id);
    });

  }, []);

  useEffect(() => {

    const unsubscribe = navigation.addListener('focus', () => {
      session.getPrefData(session.SESSION_NAME.CREATE_EXAM_QUIZ_DATA, (resType, response) => {
        // printLog("Create Exam Quiz Data : ", JSON.parse(response), true)
        if (response != undefined) {
          printLog("Create Exam Quiz Data : ", JSON.parse(response), true)
          setLeaveExamData(JSON.parse(response))
        }


        // session.getPrefData(session.SESSION_NAME.CREATE_EXAM_WRONG_ANS_QUIZ_DATA, (resType1, response1) => {
        //   // printLog("Create Exam Quiz Data : ", JSON.parse(response), true)
        //   if (response1 != undefined) {
        //     printLog("Create Exam Wrong Ans Quiz Data : ", JSON.parse(response1), true)
        //     setWrongAnsLeaveExamData(JSON.parse(response1))
        //   } else {
        //     setWrongAnsLeaveExamData(JSON.parse(response))
        //   }
        // })

      })

    });

    return unsubscribe
  }, [])

  const getExams = (userId) => {
    setIsRefreshing(true);
    const postBody = {
      customer_id: userId,
    };
    printLog('GetExamApiRequest--->', postBody, true);
    authRequest(apiPaths.GET_EXAM, postBody, true, false).then(response => {
      if (response.status == 1) {
        printLog('GetExamApiResponse--->', response.result, true);
        // printLog('EXAM Response length', response.result.length, false);

        var date = ""
        const examRes = response.result.map(item => {
          if (date == "") {
            date = getMonthNameFromDate(item.created_at)
            // printLog('date ===>>> :', date)
            return { ...item, showSection: true }
          } else {

            // printLog('date ===>>> :', date)
            if (date != getMonthNameFromDate(item.created_at)) {
              date = getMonthNameFromDate(item.created_at)
              return { ...item, showSection: true }
            } else {
              return { ...item, showSection: false }
            }
          }
        })

        setExamArray(examRes);
        printLog('examArray Data : ', examRes, true);
        // printLog('EXAM ARray', examArray.length, false);
        setIsRefreshing(false);
        setIsDataAvailable(true);
      } else {
        setIsDataAvailable(false);
        setIsRefreshing(false);
      }
    }).catch(e => {
      printLog('', e.message, false);
      setIsRefreshing(false);
      setIsDataAvailable(false);
    })
  };

  const getQuestionsByExamID = async ({ examId, isResumeData, isFromReattempt }) => {
    setIsRefreshing(true);

    // const postBody = {
    //   cust_id: userId,
    //   title: examTitle,
    //   question_total: noOfQuestion,
    //   duration_minutes: duration,
    //   topics: topics,
    // };

    const getExamUrl = `${apiPaths.BASEURL + apiPaths.GET_EXAM_BY_ID}${examId}`

    printLog('getQuestionsByIDApiRequest---->', getExamUrl, true);
    authGetRequest(getExamUrl, true, false).then(
      response => {
        printLog('getQuestionsByIDApiResponse---->', response, true);
        if (response.status == 1) {

          if (isFromReattempt) {

            navigation.navigate(STACK.CREATE_EXAM_QUIZ_SCREEN, {
              examData: response.result,
              currentIndex: 0,
              questions: null,
              timeLeftSec: 0,
              allQuestionList: response.result,
              isFromReattempt: true
            })

          } else {
            navigation.navigate(STACK.CREATE_EXAM_QUIZ_SCREEN, {
              examData: response.result,
              currentIndex: isResumeData ? leaveExamData.currentIndex : 0,
              questions: isResumeData ? leaveExamData.questions : null,
              timeLeftSec: isResumeData ? leaveExamData.timeLeftSec : 0
            })
          }

          setIsRefreshing(false);
        } else {
          showAlert(false, response.message);
          setIsRefreshing(false);
        }
      },
    ).catch(e => {
      printLog('', e.message, false);
      setIsRefreshing(false);
    })
  };

  const getExamSummary = (examId, duration, title) => {
    setIsRefreshing(true)

    const postBody = {
      cust_id: userData.id,
      exam_id: examId
    }

    printLog("GetExamSummary_Request : ", postBody, true)
    authRequest(apiPaths.EXAM_SUMMARY, postBody, true, false)
      .then((response) => {

        setIsRefreshing(false)
        printLog("GetExamSummary_Response : ", response, true)

        if (response.summary.length > 0) {
          moveToCreateExamWithIncorrectQues(examId, response.summary, duration, title)
        } else {
          getQuestionsByExamID({ examId: examId, isResumeData: false, isFromReattempt : true });
        }

      }).catch((error) => {
        setIsRefreshing(false)
        printLog("GetExamSummary_Error : ", error, true)
      })
  }

  const moveToCreateExamWithIncorrectQues = (examId, response, duration, title) => {

    const filteredWrongAnsData = response.filter(question => {
      const correctOption = question.options.find(option => option.isCorrectAnswer);
      return correctOption && question.given_answer !== correctOption.id;
    });

    var totalQues = response.length
    var inCorrectQues = filteredWrongAnsData.length
    var timeInSec = parseInt(((duration * inCorrectQues) / totalQues) * 60)

    const examData = {
      exam: {
        exam_details: {
          id: examId,
          title: title,
        }
      },
      question: filteredWrongAnsData
    }

    printLog("DATA +========= : ", examData, true)
    printLog("DATA  timeLeftSec +========= : ", parseInt(((duration * inCorrectQues) / totalQues) * 60), true)


    navigation.navigate(STACK.CREATE_EXAM_QUIZ_SCREEN, {
      examData: examData,
      currentIndex: 0,
      questions: null,
      timeLeftSec: timeInSec != null ? timeInSec : 0,
      allQuestionList: response,
      isFromReattempt: true
    })

    // navigation.navigate(STACK.CREATE_EXAM_QUIZ_SCREEN, {
    //   examData: response.result,
    //   currentIndex: 0,
    //   questions: null,
    //   timeLeftSec: 0,
    //   allQuestionList: response,
    //   isFromReattempt: true
    // })
  }

  // const moveToResultScreen = (response) => {

  //   var tempArrWrongAnsQuestions = []

  //   printLog("Wrong Ans Leave Exam Data : ", wrongAnsLeaveExamData, true )

  //   const questionList = JSON.parse(wrongAnsLeaveExamData.questions)

  //   questionList.map(item => {
  //     if (item.isAnsClicked) {

  //       item.options.map(itemOpt => {
  //         if (itemOpt.isCorrectAnswer == 1 && itemOpt.id != item.selectedOptionID) {
  //           // Wrong Ans
  //           tempArrWrongAnsQuestions.push(item)
  //         }
  //       })
  //     } else {
  //       tempArrWrongAnsQuestions.push(item)
  //     }
  //   })

  //   const updatedQuestions = tempArrWrongAnsQuestions.map((item, index) => {
  //     var foundWrong = false

  //     if (item.isAnsClicked) {

  //       item.options = item.options.map(itemOpt => {
  //         if (itemOpt.isCorrectAnswer == 1 && itemOpt.id != item.selectedOptionID) {
  //           // Wrong Ans
  //           foundWrong = true
  //         }

  //         if (itemOpt.isOptClicked) {
  //           return {...itemOpt, isOptClicked : false}
  //         } else {
  //           return {...itemOpt}
  //         }

  //       })

  //     }

  //     if (foundWrong) {
  //       foundWrong = false
  //       return {...item, isAnsClicked : false, selectedOptionID : -1}
  //     } else {
  //       return {...item};
  //     }
  //   })


  //   printLog('Updated Wrong Answered Data : ', updatedQuestions, true)
  //   // printLog('Wrong Answered Data : ', tempArrWrongAnsQuestions, true)

  //   navigation.navigate(STACK.CREATE_EXAM_QUIZ_SCREEN, {
  //     examData: response.result,
  //     currentIndex: 0,
  //     questions: JSON.stringify(updatedQuestions),
  //     timeLeftSec: wrongAnsLeaveExamData.timeLeftSec,
  //     leaveExamAllQues : wrongAnsLeaveExamData.questions
  //   })

  // }

  function renderExamItem({ item, index }) {

    const examDate = getDateTimeWithFormat(item.created_at, dateFormat.DATE_TIME_AMPM);
    const percentage = getPercentage({
      obtainedMarks: item.correct_answer_total,
      totalMarks: item.question_total,
    }) + '%'
    var ansTotal = item.correct_answer_total != null ? item.correct_answer_total : 0
    const obtainedMarks = ansTotal + '/' + item.question_total;

    var topicNames = '';
    item.topics.length > 0 && item.topics.map(topicItem => {
      if (topicNames == "") {
        topicNames += `${topicItem.topicName}`
      } else {
        topicNames += `, ${topicItem.topicName}`
      }

    })

    {/* <TouchableOpacity onPress={() => navigation.navigate('Quiz')}> */ }
    return (
      <View>
        {
          item.showSection ?
            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
              <View style={styles.section_card_view}>
                <Text style={styles.text_section}>{getMonthNameFromDate(item.created_at)}</Text>
              </View>
            </View>
            :
            null
        }

        <TouchableOpacity
          style={[styles.card_view, styles.row, { marginHorizontal: getHeightWidth(false, 15) }]}
          onPress={() => {

            if (leaveExamData != null && item.id == leaveExamData.examID) {
              getQuestionsByExamID({ examId: item.id, isResumeData: true });
            } else {
              getQuestionsByExamID({ examId: item.id, isResumeData: false });
            }

          }}
        >
          <View
            style={[styles.card_inner_view, { flex: 0.75 }]}
          >
            <Text style={styles.text_exam_topic}>{item.title}</Text>
            <Text
              style={styles.text_topic_desc}>
              {`${getStringMessage('lbl_topics')}${' - '}${topicNames}`}
            </Text>
            <Text style={styles.text_date_time}>{examDate}</Text>

            <View style={{ flexDirection: 'row', marginTop: getHeightWidth(true, 10), alignItems: 'center' }}>

              <TouchableOpacity
                style={[styles.btnBeginViewStyle, commonStyle.shadowRound]}
                onPress={() => {
                  navigation.navigate(STACK.EXAM_SUMMARY, { title: item.title, examId: item.id })
                }}
              >
                <Text style={styles.lblBeginTextStyle}>{getStringMessage('label_view_exam_summary')}</Text>
              </TouchableOpacity>

              {
                item.correct_answer_total == null || item.correct_answer_total <= 0 || item.question_total != item.correct_answer_total ?
                  <TouchableOpacity
                    style={[styles.btnBeginViewStyle, commonStyle.shadowRound, { marginLeft: heightPercentageToDP(1) }]}
                    onPress={() => {
                      // getQuestionsByExamID({ examId: item.id, isResumeData: false, isWrongAnsQuestions : true });
                      getExamSummary(item.id, item.duration_minutes, item.title)
                    }}
                  >
                    <Text style={[styles.lblBeginTextStyle, {}]}>{getStringMessage('lblReattempt')}</Text>
                  </TouchableOpacity>
                  :
                  null
              }

            </View>

            {leaveExamData != null && item.id == leaveExamData.examID ?
              <Text style={{ color: colors.red, marginEnd: 10, paddingTop: getHeightWidth(true, 10), }}>{getStringMessage('lblResume')}</Text>
              :
              null}

          </View>

          <View style={[styles.percentage_card, styles.row_percentage_card, { flex: 0.25 }]}>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.text_percentage}>{percentage}</Text>
              <Text style={styles.text_marks}>{obtainedMarks}</Text>
            </View>
            <Image
              source={imagePath.ic_back_white}
              style={styles.image_back}
              resizeMode='contain'
            />
          </View>
        </TouchableOpacity>

      </View>
    );
  }

  return (
    <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>
      <View style={commonStyle.container}>

        <View style={commonStyle.overlay}>
          <Loader isVisible={isRefreshing} />
        </View>

        <Header
          heading={getStringMessage('lblExams')}
          isShowBackButton={true}
          onBack={() => navigation.goBack()}
        />

        {
          isDataAvailable ?
            <View style={{ marginBottom: getHeightWidth(true, 30), flex: 1 }}>

              {/* {
                leaveExamData != null  ?
                <View style = {[commonStyle.marginHorizontal, styles.resumeViewStyle]}>
                  <Text style = {styles.resumeDescTextStyle}>{getStringMessage('lblResumeExamDesc').replace('##',`${leaveExamData.examTitle}`)}</Text>
                  <TouchableOpacity
                    style = {styles.resumeBtnViewStyle}
                    onPress={() => {
                      getQuestionsByExamID({examId : leaveExamData.examID});
                    }}
                  >
                    <Text style = {styles.resumeBtnTextStyle}>{getStringMessage('lblResume')}</Text>
                  </TouchableOpacity>
                </View>
                :
                null
              } */}

              <FlatList
                data={examArray}
                initialNumToRender={examArray.length}
                keyExtractor={(item, index) => index.toString()}
                renderItem={(item, index) => renderExamItem(item, index)}
              />
            </View>
            :
            <View style={commonStyle.empty_view}>
              <Text style={commonStyle.text_empty_view}>
                {getStringMessage('lbl_no_data_available')}
              </Text>
            </View>
        }
      </View>
    </SafeAreaView>
  );
};

export default ExamsScreen;
