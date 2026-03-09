import { View, Text, Image, SafeAreaView, ImageBackground, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { getHeightWidth, getStringMessage, printLog, showAlert } from '../../utils/utility';
import CustomButton from '../../components/CustomButton';
import { commonString } from '../../utils/commonStrings';
import commonStyle from '../../styles/commonStyles';
import styles from '../../styles/examResultStyle';
import imagePath from '../../utils/imagePath';
import { colors } from '../../utils/theme';
import CirclularProgressbar from '../../components/CirclularProgressbar';
import { heightPercentageToDP, widthPercentageToDP } from '../../utils/ResponsiveScreen';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/Header';
import { apiPaths } from '../../api/apiPath';
import authRequest from '../../api/authRequest';
import { STACK } from '../../utils/constants';
import Loader from '../../components/Loader';
import * as session from '../../utils/session'
import authGetRequest from '../../api/authGetRequest';

var userData = {};

const ExamResultScreen = ({ navigation, route }) => {

  const [totalQues, setTotalQues] = useState(0);
  const [totalCorrectAns, setTotalCorrectAns] = useState(0);

  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    printLog("Params : ", route.params, true)
    setTotalQues(route.params.totalQues);

    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
      printLog('userInfoo--->', response, true);
      userData = response;
    });

    setTotalCorrectAns(
      route.params?.wrongCorrectAns != undefined ?
        route.params.wrongCorrectAns :
        route.params.totalCorrectAns);
  }, [])

  const getQuestionsByExamID = async ({ examId }) => {
    setIsRefreshing(true);

    const getExamUrl = `${apiPaths.BASEURL + apiPaths.GET_EXAM_BY_ID}${examId}`

    printLog('getQuestionsByIDApiRequest---->', getExamUrl, true);
    authGetRequest(getExamUrl, true, false).then(
      response => {
        printLog('getQuestionsByIDApiResponse---->', response, true);
        if (response.status == 1) {

          setIsRefreshing(false);
          
          navigation.reset({
            index: 0,
            routes: [{ 
                name: STACK.CREATE_EXAM_QUIZ_SCREEN, params : {
                  examData: response.result,
                  currentIndex: 0,
                  questions: null,
                  timeLeftSec: 0,
                  allQuestionList: response.result,
                  isFromReattempt: true
                }
              },
            ]
          })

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

    navigation.reset({
      index: 0,
      routes: [{ 
          name: STACK.CREATE_EXAM_QUIZ_SCREEN, params : {
            examData: examData,
            currentIndex: 0,
            questions: null,
            timeLeftSec: timeInSec != null ? timeInSec : 0,
            allQuestionList: response,
            isFromReattempt: true
          }
        },
      ]
    })

    // navigation.navigate(STACK.CREATE_EXAM_QUIZ_SCREEN, {
    //   examData: examData,
    //   currentIndex: 0,
    //   questions: null,
    //   timeLeftSec: timeInSec != null ? timeInSec : 0,
    //   allQuestionList: response,
    //   isFromReattempt: true
    // })

    // navigation.navigate(STACK.CREATE_EXAM_QUIZ_SCREEN, {
    //   examData: response.result,
    //   currentIndex: 0,
    //   questions: null,
    //   timeLeftSec: 0,
    //   allQuestionList: response,
    //   isFromReattempt: true
    // })
  }



  const submitExam = (isBackToHome, isBackToCreateExamQuizScreen = false) => {

    setIsRefreshing(true);

    var examDetails = route.params.examDetails

    const postBody = {
      exam_id: examDetails.exam_id,
      correct_answer_total: route.params.totalCorrectAns,
      exam_result: examDetails.exam_result,
      cust_id: examDetails.cust_id
    };

    printLog('submitExamCategoryRequest---->', postBody, true);
    authRequest(apiPaths.EXAM_SUBMIT, postBody, true, false).then(
      response => {
        printLog('submitExamCategoryResponse---->', response, true);
        if (response.status == 1) {
          // showAlert(true, response.message);
          setIsRefreshing(false);

          if (isBackToCreateExamQuizScreen) {

            getExamSummary(response.result.id, response.result.duration_minutes, response.result.title)
            // getQuestionsByExamID({ examId: response.result.id });
            
          } else {
            if (isBackToHome) {

              navigation.reset({
                index: 0,
                routes: [{ 
                    name: STACK.BOTTOM_TAB,
                    // state: {
                    //   routes: [
                    //     {
                    //       name : STACK.CREATE_EXAM_STACK,
                    //       params: {}
                    //     },
                    //     {
                    //       name : STACK.CREATE_EXAM_SCREEN,
                    //       params: {}
                    //     },
                    //   ]
                    // }
                  },
                ]
              })

            } else {
              navigation.reset({
                index: 0,
                routes: [{
                  name: STACK.EXAM_SUMMARY,
                  params: { examId: route.params?.examDetails?.exam_id, title: route.params?.examDetails?.title, isFromResult: true }
                }]
              })
            }
          }
          

        } else {
          showAlert(false, response.message);
          setIsRefreshing(false);

          navigation.reset({
            index: 0,
            routes: [{ 
                name: STACK.BOTTOM_TAB,
                // state: {
                //   routes: [
                //     {
                //       name : STACK.CREATE_EXAM_STACK,
                //       params: {}
                //     },
                //     {
                //       name : STACK.CREATE_EXAM_SCREEN,
                //       params: {}
                //     },
                //   ]
                // }
              },
            ]
          })

        }


      },
    ).catch(e => {
      printLog('', e.message, false);
      setIsRefreshing(false);
    })
  };

  return (
    <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>
      <View style={{ flex: 1 }}>
        <Loader isVisible={isRefreshing} />
        <Header
          heading={getStringMessage('lblExamResult')}
        />
        {/* <ImageBackground
          source={imagePath.img_top_background}
          style={styles.top_bar_image}>
          <Text style={styles.top_bar_lable}>
            {commonString.header_exam_result}
          </Text>
        </ImageBackground> */}

        <View style={styles.card_view}>
          <View
            style={{
              marginTop: getHeightWidth(true, 30),
              height: getHeightWidth(true, 63),
              justifyContent: 'space-between',
            }}>
            <Text style={styles.text_congratulations}>{getStringMessage('lblCongratulations')}</Text>
            <Text style={styles.text_completed}>{getStringMessage('lblYouHaveCompleted')}</Text>
          </View>
          <View
            style={{ alignItems: 'center', marginTop: getHeightWidth(true, 30) }}>

            <CirclularProgressbar
              progress={(totalCorrectAns / totalQues) * 100}
              radius={heightPercentageToDP(10)}
              strokeColor={colors.dark_blue}
              strokeWidth={25}
              text={`${totalCorrectAns}/${totalQues}`}
              textColor={colors.dark_blue}
            />
          </View>

              <View style={[commonStyle.marginHorizontal, { marginVertical: getHeightWidth(true, 20) }]}>
                <View style={[[{ flexDirection: 'row', justifyContent: 'space-evenly', }]]}>
                  <CustomButton
                    text={getStringMessage('lblBackToHome')}
                    minWidth={!route.params?.isFromCreateExam ? '100%' : widthPercentageToDP(40)}
                    onPress={() => {
                      if (route.params?.isFromCreateExam) {
                        submitExam(true);

                      } else {
                        navigation.reset({
                          index: 0,
                          routes: [{
                            name: STACK.BOTTOM_TAB,
                          }
                          ]
                        })
                      }
                    }
                    }
                  />

                  {
                    route.params.isFromCreateExam ?
                      <CustomButton
                        text={getStringMessage('label_view_exam_summary')}

                        minWidth={widthPercentageToDP(40)}
                        onPress={() => {
                          // if (route.params?.isFromCreateExam) {
                            submitExam(false);
                          // } 
                          // else {
                          //   navigation.reset({
                          //     index: 0,
                          //     routes: [{
                          //       name: STACK.EXAM_SUMMARY,
                          //       params: { examId: route.params?.examDetails?.exam_id, title: route.params?.examDetails?.title, isFromResult: true }
                          //     }
                          //     ]
                          //   })
                          // }


                        }
                        }
                      />
                      :
                      null
                  }

                </View>

                {
                  route.params?.isFromCreateExam ? 
                  <View style={{ marginTop: getHeightWidth(true, 20) }}>
                    <CustomButton
                      text={getStringMessage('lblReattempt')}
                      minWidth={widthPercentageToDP(40)}
                      onPress={() => {  

                        submitExam(false, true)
                      }}
                    />
                  </View>
                  :
                  null
                }

              </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ExamResultScreen;
