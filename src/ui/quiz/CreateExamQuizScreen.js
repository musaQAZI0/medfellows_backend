import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import React, { Children, useEffect, useRef, useState } from 'react';
import { commonString } from '../../utils/commonStrings';
import { getHeightWidth, printLog, showAlert } from '../../utils/utility';
import imagePath from '../../utils/imagePath';
import styles from '../../styles/quizStyle';
import commonStyle from '../../styles/commonStyles';
import { colors, fontWeight, fonts } from '../../utils/theme';
import DialogComment from '../../components/DialogComment';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import Loader from '../../components/Loader';
import { getStringMessage } from '../../utils/utility';
import * as session from '../../utils/session';

import { heightPercentageToDP } from '../../utils/ResponsiveScreen';

import QuizTimerProgressbar from '../../components/QuizTimerProgressbar';
import CustomAlertDialog from '../../components/CustomAlertDialog';
import CustomDialog from '../../components/CustomDialog';
import { STACK } from '../../utils/constants';
import Video from '../../components/CompatVideo';
import ImageViewerDialogue from '../../components/ImageViewerDialogue';


const CreateExamQuizScreen = ({ navigation, route }) => {

  const [showDialog, setShowDialog] = useState(false);
  const [titleName, setTitleName] = useState('');
  const [isClick, setIsClick] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(route.params?.currentIndex);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [questions, setQuestions] = useState([]);
  const questionsRef = useRef();
  questionsRef.current = questions
  const [description, setDescription] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isDataAvailable, setIsDataAvailable] = useState(true);
  const [userInfo, setUserInfo] = useState(null);
  const userInfoRef = useRef();
  userInfoRef.current = userInfo

  const [comments, setCommentsArray] = useState([]);
  const [quesId, setQuesId] = useState('');
  const [parentId, setParentId] = useState('0');
  const [writeComment, setWriteComment] = useState('');
  const [isParent, setIsParent] = useState('0');
  const [isReply, setIsReply] = useState(false);

  const [commentCount, setCommentCount] = useState(0);
  const [progressPercentage, setProgressPercentage] = useState(0)
  const progressPercentageRef = useRef()
  progressPercentageRef.current = progressPercentage
  const [examData, setExamData] = useState({});
  const examDataRef = useRef();
  examDataRef.current = examData
  //   const [totalTime,setTotalTime] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalExamTimeInSecond, setTotalExamTimeInSecond] = useState(0)
  const totalExamTimeInSecondRef = useRef()
  totalExamTimeInSecondRef.current = totalExamTimeInSecond

  const [isAlertLeaveDialogVisible, setAlertLeaveDialogVisible] = useState(false);

  const [isShowDontAskOpt, setShowDontAskOpt] = useState(false)
  const [dontAskAgainSessionValue, setDontAskAgainSessionValue] = useState(false);

  const videoRef = useRef(null);

  const [isShowImagePreview, setShowImagePreview] = useState(false)
  const [imagePreviewURL, setImagePreviewURL] = useState('')

  const [isImageOption, setIsImageOption] = useState(false);

  useEffect(() => {
    printLog("Routes_CreateExamQuizScreen : ", route.params, true)
    printLog("Routes : CurrentIndex : ", route.params.currentIndex, false)

    var examdetails = route.params.examData
    setExamData(examdetails)
    // setTotalTime(parseInt(examdetails.exam?.exam_details.duration_minutes * 60  ))
    //todo :


    if (route.params?.timeLeftSec != 0) {
      setTotalExamTimeInSecond((parseInt(route.params?.timeLeftSec)))
      setTimeLeft(parseInt(route.params?.timeLeftSec))

    } else {
      setTotalExamTimeInSecond((parseInt(examdetails.exam?.exam_details.duration_minutes * 60)))
      setTimeLeft(parseInt(examdetails.exam?.exam_details.duration_minutes * 60))
    }

    // else if(route.params?.allQuestionList != null && route.params?.timeLeftSec == 0) {
    //   setTotalExamTimeInSecond(0)
    //   setTimeLeft(parseInt(0))
    // } 

    setTitleName(examdetails.exam.exam_details.title);

    if (route.params?.questions != null) {
      printLog("route.params?.questions ======>")
      setQuestions(JSON.parse(route.params?.questions));
    } else {
      if (examdetails.question.length > 0) {

        var arrQuestions = examdetails.question;
        arrQuestions.map(item => {
          item.isAnsClicked = false,
            item.selectedOptionID = -1
        })

        setQuestions(arrQuestions);
        setIsDataAvailable(arrQuestions.length > 0);

        getCommentCount(arrQuestions[0].questionId)
      }
    }

    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
      printLog('userInfoo--->', response, true);
      setUserInfo(response);
    });

    if (!route.params?.isFromReattempt) {
      session.setPrefData(session.SESSION_NAME.CREATE_EXAM_QUIZ_DATA, null, (data, response) => {
        printLog('CREATE_EXAM_QUIZ_DATA : Response : ', response, true)
      })
    }


    session.getPrefData(session.SESSION_NAME.DONT_SHOW_AGAIN, (resType, response) => {
      printLog("Dont Ask Again Session Value : ", response, true)
      setShowDontAskOpt(response)
      setDontAskAgainSessionValue(response)
    })

  }, [])

  useEffect(() => {

    if (questionsRef.current.length > 0) {
      setQuesId(questionsRef.current[currentIndex].questionId);
      handleHTMLCommentView();
    }

    printLog("Quizzzzzz")

  }, [currentIndex])


  useEffect(() => {
    let timer = null
    if (!isRefreshing) {
      timer = setInterval(() => {

        setTimeLeft(prevTimeLeft => {

          if (prevTimeLeft <= 0) {
            clearInterval(timer);

            moveToResultScreen();
            return 0;
          } else {
            let per = (prevTimeLeft * 100) / totalExamTimeInSecondRef.current || 0
            // console.log("timeLeft--->",totalExamTimeInSecondRef.current.toString())
            // console.log("remaining--->", 100- per)
            setProgressPercentage(100 - per)
            // printLog("Question Length : ", questionsRef.current.length, true)

          }
          return prevTimeLeft - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const getCommentCount = (quesId) => {
    setIsRefreshing(true);

    const postBody = {
      questionId: quesId,
    };
    printLog('CommentCountApiRequest--->', postBody, true);
    authRequest(apiPaths.GET_COMMENTS_COUNT, postBody, true, false).then(response => {
      setIsRefreshing(false);

      if (response.status == 1) {
        printLog('CommentCountApiResponse--->', response.result, true);
        setCommentCount(response.result);
        // printLog("Question Length 111 => ", questionsRef.current.length, false)

      }
    }).catch(e => {
      console.log('CommentCountApiError--->', e.message);
      setIsRefreshing(false);
    })
  };

  const createComment = ({
    userId,
    questionId,
    comment,
    is_parent,
    parentId,
  }) => {

    setIsRefreshing(true);
    const postBody = {
      userId: userId,
      questionId: questionId,
      comment: comment,
      is_parent: is_parent,
      parentId: parentId,
    };
    printLog('CreateCommentApiRequest--->', postBody, true);
    authRequest(apiPaths.CREATE_COMMENTS, postBody, true, false).then(
      response => {
        printLog('CreateCommentApiResponse--->', response.result, true);
        // setParentId(response.result.id ? response.result.id : '0');
        console.log('PARENT ID--->', parentId);
        getComments(quesId != '' ? quesId : questionsRef.current[currentIndex].questionId);
        setIsRefreshing(false);
        setWriteComment('');
        setIsReply(false)
        setIsParent('0');
        setParentId('0');
      },
    ).catch(e => {
      console.log(e.message);
      setIsRefreshing(false);
    })
  };

  const getComments = (quesId) => {

    printLog("Question ID ===>>> : ", quesId)

    setIsRefreshing(true);
    const postBody = {
      questionId: quesId,
    };
    printLog('getCommentApiRequest--->', postBody, true);
    authRequest(apiPaths.GET_ALL_COMMENTS, postBody, true, false).then(
      response => {
        printLog('getCommentsApiResponse--->', response.result, true);
        printLog(
          'commentlength--->',
          response.result.length.toString(),
          true,
        );

        setCommentsArray(response.result);
        setShowDialog(true);
        onPressReply(null)
        setIsRefreshing(false);
      },
    ).catch(e => {
      console.log(e.message);
      setIsRefreshing(false);
    })
  };

  const onPressReply = item => {

    if (item != null) {
      setIsReply(true);
      setIsParent('1');
      console.log('ITEM--> Reply', item);
      setParentId(item.id ? item.id : '0');
    } else {
      setIsReply(false);
      setIsParent('0');
      console.log('ITEM--> Reply', item);
      setParentId('0');
    }

    getCommentCount(questionsRef.current[currentIndex].questionId)
  };

  const handleOptionClick = index => {

    printLog(`Question ID : ${questionsRef.current[currentIndex].questionId}, Option ID : ", ${questionsRef.current[currentIndex].options[index].id}`)

    const updatedData = questionsRef.current.map((itemQues, indexQues) => {
      if (currentIndex == indexQues) {

        const updatedOpts = itemQues.options.map((itemOpt, indexOpt) => {

          if (index === indexOpt) {
            return {
              ...itemOpt,
              isOptClicked: true
            }
          } else {
            return {
              ...itemOpt,
              isOptClicked: false
            }
          }

        })

        return {
          ...itemQues,
          isAnsClicked: true,
          selectedOptionID: questionsRef.current[currentIndex].options[index].id,
          options: updatedOpts
        }
      } else {
        return itemQues
      }
    })

    printLog("Updated Question Data : ", updatedData, true)
    setQuestions(updatedData);

    setIsClick(true);
    setSelectedOptionIndex(index);

    handleHTMLCommentView();
    setQuesId(questionsRef.current[currentIndex].questionId);
  };

  const handleHTMLCommentView = () => {
    const regex = /<[^>]*>/mgi
    const text = questionsRef.current[currentIndex].description || ""
    const text_without_tags = text.replace(regex, "")

    setDescription(text_without_tags);
  }

  const OptionView = ({ text, index, arrayLength, onPress }) => {
    return (
      <TouchableOpacity
        style={{ flex: 1, marginLeft: isImageOption ? index % 2 != 0 ? getHeightWidth(false, 20) : 0 : 0 }}
        onPress={() => onPress()}
      >
        {/* <View style={styles.option_card}>
          <Text style={styles.text_options}>{text}</Text>
        </View> */}

        {
          isImageOption &&
          <View style={[styles.option_card, {
            height: getHeightWidth(true, 100),
            width: (Dimensions.get('screen').width - getHeightWidth(false, 60)) / 2,
          }]}>
            <Text style={styles.text_options}>{text}</Text>
          </View>
        }

        {
          !isImageOption &&
          <View style={[styles.option_card, { flex: 1 }]}>
            <Text style={styles.text_options}>{text}</Text>
          </View>
        }
      </TouchableOpacity>
    );
  };

  const OptionViewImage = ({ text, index, image, arrayLength, onPress }) => {
    const [isImageRefreshing, setIsImageRefreshing] = useState(false);
    const isEven = arrayLength % 2 == 0 ? true : false

    return (
      <TouchableOpacity
        style={[{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: index % 2 != 0 ? getHeightWidth(false, 20) : 0 }]}
        onPress={() => onPress()}
      >
        <View style={[styles.option_card]}>
          {/* <Text style={styles.text_options}>{text}</Text> */}
          <Image
            source={{ uri: image }}
            style={styles.commonImageAnsStyle}
            resizeMode='cover'
            onLoadStart={() => setIsImageRefreshing(true)}
            onLoadEnd={() => setIsImageRefreshing(false)}
          />
          {isImageRefreshing && 
            <View style={{position : 'absolute', top : 0, bottom : 0, left : 0, right : 0, justifyContent : 'center'}}>
              <ActivityIndicator />
            </View>
          }
        </View>
      </TouchableOpacity>
    );
  };

  const AnswerView = ({ text, index, arrayLength, onPress }) => {
    const isEven = arrayLength % 2 == 0 ? true : false

    return (
      <TouchableOpacity style={{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: isImageOption ? index % 2 != 0 ? getHeightWidth(false, 20) : 0 : 0 }}>
        <View style={[styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
          <View style={styles.card_your_ans_lable1}>
            <Text style={styles.lable_your_ans}>
              {getStringMessage('lblYourAnswer')}
            </Text>
          </View>
        </View>
        {/* <View style={styles.ans_card}>
          <Text style={styles.ans_text}>{text}</Text>
        </View> */}

        {
          isImageOption &&
          <View style={[styles.ans_card, {
            height: getHeightWidth(true, 100),
            width: (Dimensions.get('screen').width - getHeightWidth(false, 60)) / 2,
          }]}>
            <Text style={styles.ans_text}>{text}</Text>
          </View>
        }

        {
          !isImageOption &&
          <View style={[styles.ans_card, { flex: 1 }]}>
            <Text style={styles.ans_text}>{text}</Text>
          </View>
        }
      </TouchableOpacity>
    );
  };

  const AnswerViewImage = ({ text, image, index, arrayLength, onPress }) => {
    const isEven = arrayLength % 2 == 0 ? true : false

    return (
      <TouchableOpacity style={[{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: index % 2 != 0 ? getHeightWidth(false, 20) : 0 }]}>
        <View style={[styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
          <View style={styles.card_your_ans_lable1}>
            <Text style={styles.lable_your_ans}>
              {getStringMessage('lblCorrectAnswer')}
            </Text>
          </View>
        </View>
        <View style={styles.ans_card}>
          {/* <Text style={styles.right_ans_text}>{text}</Text> */}
          <Image
            source={{ uri: image }}
            style={styles.commonImageAnsStyle}
            resizeMode='cover'
          />
          <View style={[styles.commonImageAnsStyle, { position: 'absolute', backgroundColor: colors.light_purple_opacity }]} />
        </View>
      </TouchableOpacity>
    );
  };

  function renderOptionItem( item, index, isImageOption, arrayLength ) {

    // if (isClick && item.isCorrectAnswer == 1) {
    //   return <RightAnswerView text={item.questionImageText} />;
    // } else if (
    //   isClick &&
    //   index === selectedOptionIndex &&
    //   item.isCorrectAnswer == 0
    // ) {
    //   return <WrongAnswerView text={item.questionImageText} />;
    // } else {
    //   return (
    //     <OptionView
    //       text={item.questionImageText}
    //       onPress={() => handleOptionClick(index)}
    //     />
    //   );
    // }

    if (index == arrayLength - 1) {
      setIsImageOption(isImageOption)
    }

    if (item?.questionImageUrl != null) {

      if (item.isOptClicked) {
        return <AnswerViewImage text={item.questionImageText} index={index} image={item.questionImageUrl} arrayLength={arrayLength}/>
      } else {
        return (
          <OptionViewImage
            text={item.questionImageText}
            index={index}
            image={item.questionImageUrl}
            arrayLength={arrayLength}
            onPress={() => handleOptionClick(index)}
          />
        );
      } 
    } else {

      if (item.isOptClicked) {
        return <AnswerView text={item.questionImageText} index={index} />
      } else {
        return (
          <OptionView
            text={item.questionImageText}
            index={index}
            image={item.questionImageUrl}
            onPress={() => handleOptionClick(index)}
          />
        );
      } 
    }

    // return (
    //   item.isOptClicked ?
    //     <AnswerView text={item.questionImageText} />
    //     :
    //     <OptionView
    //       text={item.questionImageText}
    //       onPress={() => handleOptionClick(index)}
    //     />
    // );
  }

  function renderQuizItem({ item, index }) {
    return (
      <View style={{ alignItems: 'center' }}>
        <Text style={styles.style_question}>{item.question}</Text>

        {
          item.videoUrl != null ?
            item.videoUrl.includes('.mp4') ?
              <TouchableOpacity
                style={styles.commonImageQueContainerStyle}
                onPress={() => {
                  setImagePreviewURL(item.videoUrl)
                  setShowImagePreview(true)
                }}
              >
                <Video
                  source={{ uri: item.videoUrl }}
                  ref={videoRef}
                  onError={() => {
                    printLog("Error Loading Video!!!!")
                  }}
                  style={styles.commonImageQueStyle}
                  resizeMode="cover"
                />
              </TouchableOpacity>
              :
              <TouchableOpacity
                style={styles.commonImageQueContainerStyle}
                onPress={() => {
                  setImagePreviewURL(item.videoUrl)
                  setShowImagePreview(true)
                }}
              >
                <Image
                  source={{ uri: item.videoUrl }}
                  style={styles.commonImageQueStyle}
                  resizeMode='cover'
                />
              </TouchableOpacity>
            :
            null
        }
      </View>
    );
  }

  const handleBack = () => {

    if (currentIndex > 0) {

      if (questionsRef.current[currentIndex - 1].isAnsClicked) {
        setIsClick(true);
      }
      setCurrentIndex(currentIndex - 1);

      getCommentCount(questionsRef.current[currentIndex - 1].questionId)
    }
  };

  const handleNext = (isSkip) => {

    setIsClick(false);

    if (isSkip == false) {
      if (questionsRef.current[currentIndex]?.isAnsClicked == false) {
        showAlert(false, getStringMessage('lbl_select_one_option'));

      } else {

        if (currentIndex < questionsRef.current.length - 1) {
          setCurrentIndex(currentIndex + 1);

        } else if (currentIndex == questionsRef.current.length - 1) {
          printLog('Final Updated Data : ', questionsRef.current, true);
          moveToResultScreen();
        }
      }
    } else {
      if (currentIndex < questionsRef.current.length - 1) {
        setCurrentIndex(currentIndex + 1);

      } else if (currentIndex == questionsRef.current.length - 1) {
        moveToResultScreen();
      }
    }

    if (currentIndex < questionsRef.current.length - 1) {
      getCommentCount(questionsRef.current[currentIndex + 1].questionId)
    }

  };

  const moveToResultScreen = () => {

    if (route.params?.isFromReattempt == true && route.params?.allQuestionList.length > 0) {
      moveToResultScreenWithWrongAnsweredData()
      return
    }

    var totalCorrectAnsCount = 0;
    printLog("Questions : Final ", questionsRef.current, true)

    questionsRef.current.map(item => {
      if (item.isAnsClicked) {
        // var ansId = item.selectedOptionID;

        item.options.map(itemOpt => {
          if (itemOpt.isCorrectAnswer == 1 && itemOpt.id == item.selectedOptionID) {
            // correct Ans
            totalCorrectAnsCount += 1;
            // {"question_id":"1","answer_id":"3"}
          }
        })
      }
    })

    var arrExamData = [];
    questionsRef.current.map(async (item) => {
      if (item.isAnsClicked) {

        var objExamData = {}
        objExamData.question_id = item.questionId
        objExamData.answer_id = item.selectedOptionID
        arrExamData.push(objExamData)
      }
    })

    printLog('Total Correct Ans : ', totalCorrectAnsCount)
    const examDetailsData = {
      exam_id: examDataRef.current.exam?.exam_details.id,
      cust_id: userInfoRef?.current.id,
      exam_result: arrExamData,
      title: examDataRef.current.exam?.exam_details.title
    }
    printLog('examDetailsData : ', examDetailsData)

    navigation.navigate(STACK.EXAM_RESULT, {
      totalQues: questionsRef.current.length,
      totalCorrectAns: totalCorrectAnsCount,
      isFromCreateExam: true,
      examDetails: examDetailsData

    })

  }

  const moveToResultScreenWithWrongAnsweredData = () => {

    printLog("Wrong Answered Question Block", route.params.allQuestionList, true)
    printLog("Current Question Block", questionsRef.current, true)

    var totalCorrectAnsCount = 0;
    var totalCurrentWrongCorrectAnsCount = 0;
    var allQuesExamData = route.params.allQuestionList

    var arrExamData = []

    // allQuesExamData.map(item => {
    //   if (item.isAnsClicked) {

    //     item.options.map(itemOpt => {
    //       if (itemOpt.isCorrectAnswer == 1 && itemOpt.id == item.selectedOptionID) {
    //         // correct Ans
    //         totalCorrectAnsCount += 1;

    //         var objExamData = {}
    //         objExamData.question_id = item.questionId
    //         objExamData.answer_id = item.selectedOptionID
    //         arrExamData.push(objExamData)
    //       }
    //     })
    //   }
    // })

    // allQuesExamData.map(allQueItem => {
    //   questionsRef.current.map(queItem => {

    //     if (allQueItem.questionId != queItem.questionId) {
    //       // correct Ans
    //       printLog("Total Correct")
    //       totalCorrectAnsCount += 1;
    //       // totalCurrentWrongCorrectAnsCount += 1;
    //       return
    //     }
    //   })

    //   var objExamData = {}
    //   objExamData.question_id = allQueItem.questionId
    //   objExamData.answer_id = allQueItem.given_answer //Topic ID
    //   arrExamData.push(objExamData)
    //   return
    // })

    allQuesExamData.forEach(allQueItem => {
      // Use a flag to track if a match was found
      let matchFound = false;

      questionsRef.current.forEach(queItem => {
        // Check if the question IDs match
        if (allQueItem.questionId === queItem.questionId) {
          matchFound = true;
          // If needed, add additional logic to handle correct/incorrect answers here
          return; // Exit the inner loop early if a match is found
        }
      });

      // If no match was found, count as correct answer
      if (!matchFound) {
        matchFound = false;
        printLog("Total Correct");
        totalCorrectAnsCount += 1;

        // Construct the exam data object and add it to the array
        const objExamData = {
          question_id: allQueItem.questionId,
          answer_id: allQueItem.given_answer // Topic ID
        };
        arrExamData.push(objExamData);
      }

    });

    // questionsRef.current.map(item => {
    //   if (item.isAnsClicked) {

    //     item.options.map(itemOpt => {
    //       if (itemOpt.isCorrectAnswer == 1 && itemOpt.id == item.selectedOptionID) {
    //         // correct Ans
    //         printLog("Total Current Correct")
    //         totalCorrectAnsCount += 1;
    //         totalCurrentWrongCorrectAnsCount += 1;

    //         var objExamData = {}
    //         objExamData.question_id = item.questionId
    //         objExamData.answer_id = itemOpt.id
    //         arrExamData.push(objExamData)
    //         return
    //       }
    //     })
    //   }
    // })

    questionsRef.current.forEach(item => {
      if (item.isAnsClicked) {
        item.options.forEach(itemOpt => {
          if (itemOpt.isCorrectAnswer == 1 && itemOpt.id == item.selectedOptionID) {
            // Correct Answer
            printLog("Total Current Correct");
            totalCorrectAnsCount += 1;
            totalCurrentWrongCorrectAnsCount += 1;
          }
        });
      }

      const objExamData = {
        question_id: item.questionId,
        answer_id: item.selectedOptionID
      };
      arrExamData.push(objExamData);
    });

    const examDetailsData = {
      exam_id: examDataRef.current.exam?.exam_details.id,
      title: examDataRef.current.exam?.exam_details.title,
      cust_id: userInfoRef?.current.id,
      exam_result: arrExamData,
    }
    printLog('totalQues : ', questionsRef.current.length)
    printLog('totalCorrectAns : ', totalCorrectAnsCount)
    printLog('wrongCorrectAns : ', totalCurrentWrongCorrectAnsCount)
    printLog('isFromCreateExam : ', true)
    printLog('examDetails : ', examDetailsData)

    navigation.navigate(STACK.EXAM_RESULT, {
      totalQues: questionsRef.current.length,
      totalCorrectAns: totalCorrectAnsCount,
      wrongCorrectAns: totalCurrentWrongCorrectAnsCount,
      isFromCreateExam: true,
      examDetails: examDetailsData

    })

  }

  const fillExamData = async () => {
    const arrExamData = [];

    // Loop through questionsRef.current asynchronously
    await Promise.all(questionsRef.current.map(async (item) => {
      if (item.isAnsClicked) {
        var objExamData = {};
        objExamData.question_id = item.questionId;
        objExamData.answer_id = item.selectedOptionID;
        arrExamData.push(objExamData);
      }
    }));

    return arrExamData;
  };

  const BottomViewWithTimer = () => {
    return (
      <View style={styles.bottom_view}>
        <Image style={styles.image_bottom} source={imagePath.img_mask_view} />
        <View style={styles.overlay}>
          <View style={styles.row_timer}>
            <TouchableOpacity onPress={() => handleBack()}>
              <View style={[styles.view_circle_back, {
                height: getHeightWidth(true, 72),
                width: getHeightWidth(true, 72), borderRadius: getHeightWidth(true, 72) / 2,
              }]}>
                <View style={[styles.rightArrowContainer, { paddingBottom: 0 }]}>
                  <Image
                    source={imagePath.ic_back}
                    style={styles.next_image}></Image>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={{ zIndex: 1 }}>
              {/* <View style={[styles.view_timer_circle,{backgroundColor:'red'}]}>
                <View style={styles.style_align_justify_center}>
                    <Text>{formatTime(timeLeft)}</Text>
                </View>
              </View> */}
              <QuizTimerProgressbar
                radius={heightPercentageToDP(7)}
                progress={progressPercentageRef.current != "-Infinity" ? progressPercentageRef.current : 0}
                strokeColor={'#459C8B'}
                strokeWidth={2}
                backgroundColor={colors.color_white}
                text={formatTime(timeLeft || 0)}
                textColor={"#459C8B"}
                textSize={5}
                fontFamily={fonts.Regular}
                fontWeight={fontWeight.weight_600}
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => handleNext(false)}>
              <View style={[styles.view_circle_next, {
                height: getHeightWidth(true, 72),
                width: getHeightWidth(true, 72), borderRadius: getHeightWidth(true, 72) / 2,
              }]}>
                <View style={[styles.rightArrowContainer, { paddingBottom: 0 }]}>
                  <Image
                    source={imagePath.ic_next}
                    style={styles.next_image}></Image>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.view_footer}></View>
      </View>
    );
  };

  const leaveQuiz = () => {

    var createExamData = {
      examID: examData.exam.exam_details.id,
      examTitle: examData.exam.exam_details.title,
      currentIndex: currentIndex,
      questions: JSON.stringify(questionsRef.current),
      timeLeftSec: timeLeft
    }
    printLog("Leave : createExamData : ", createExamData)

    session.setPrefData(session.SESSION_NAME.CREATE_EXAM_QUIZ_DATA, JSON.stringify(createExamData), (data, response) => {
      printLog("Navigation : ", navigation.canGoBack())
      if (navigation.canGoBack()) {
        navigation.goBack()
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: STACK.BOTTOM_TAB }]
        })
      }

    })

  }

  return (
    <SafeAreaView style={commonStyle.container}>

      {/* <TouchableOpacity onPress={() => console.log("QuestionLength : ", questionsRef.current.length)}>
          <Text>Hitarthi</Text>
        </TouchableOpacity> */}

      <View style={[commonStyle.container]}>
        <View style={commonStyle.overlay}>
          <Loader isVisible={isRefreshing} />
        </View>

        <CustomAlertDialog
          header={getStringMessage('lbl_medfellows')}
          message={getStringMessage('lblLeaveQuizDesc')}
          isVisible={isAlertLeaveDialogVisible}
          onPress={() => {
            // printLog("Navigation to quiz screen", examData, true)
            // navigation.navigate('CreateExamQuizScreen', {examData : examData, currentIndex : 0})

            session.setPrefData(session.SESSION_NAME.DONT_SHOW_AGAIN, isShowDontAskOpt, (resType, response) => { })
            leaveQuiz();
          }}
          isShowDontAskAgainOpt={!dontAskAgainSessionValue}
          dontAskAgainChecked={dontAskAgainSessionValue}
          onClickDontAskAgainOpt={(value) => {
            // printLog("Dont Ask value : ", value)
            setShowDontAskOpt(value)
          }}
          onClose={() => setAlertLeaveDialogVisible(false)}
          firstBtnText={getStringMessage('lbl_ok')}
          secondBtnText={getStringMessage('lbl_cancel')}
        />

        <ImageViewerDialogue
          imageURL={imagePreviewURL}
          isVisible={isShowImagePreview}
          onClose={() => setShowImagePreview(false)}
        />


        <View
          style={[
            commonStyle.container,
            { backgroundColor: colors.light_purple },
          ]}>
          {isDataAvailable && (
            // <View style={styles.style_align_justify_center}>
            // </View>

            <View style={styles.question_lable_view}>
              <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                <Text style={styles.lable_question}>{`${getStringMessage('lblQuestion')} ${currentIndex + 1}/${questionsRef.current.length}`}</Text>
              </View>
            </View>
          )}
          <View>
            <ImageBackground
              source={imagePath.img_top_background}
              style={styles.img_background}
              resizeMode='cover'
            >
              <View style={[styles.style_align_justify_center]}>
                {/* Leave */}
                <TouchableOpacity
                  onPress={() => {
                    if (dontAskAgainSessionValue) {
                      printLog("11111")
                      leaveQuiz();
                    } else {
                      if (!route.params?.isFromReattempt) {
                        printLog("2222222")
                        setAlertLeaveDialogVisible(true)
                      } else {
                        printLog("Navigation : ", navigation.canGoBack())
                        if (navigation.canGoBack()) {
                          printLog("333333")
                          navigation.goBack()
                        } else {
                          printLog("44444")
                          navigation.reset({
                            index: 0,
                            routes: [{ name: STACK.BOTTOM_TAB }]
                          })
                        }
                      }
                    }
                  }}
                  style={[styles.text_skip_View_style, { left: 10 }]}
                >
                  <Text style={styles.text_leave}>{getStringMessage('lblLeave')}</Text>
                </TouchableOpacity>

                {/* Topic Name */}
                <Text style={styles.text_heading}>{titleName}</Text>

                {/* Skip */}
                <TouchableOpacity
                  onPress={() => {
                    handleNext(true)
                  }}
                  style={styles.text_skip_View_style}
                >
                  <Text style={styles.text_leave}>{getStringMessage('lblSkip')}</Text>
                </TouchableOpacity>
              </View>

            </ImageBackground>
          </View>

          {!isDataAvailable && (
            <View style={commonStyle.empty_view}>
              <Text style={commonStyle.text_empty_view}>
                {getStringMessage('lbl_no_data_available')}
              </Text>
            </View>
          )}

          {isDataAvailable && (
            <ScrollView
              style={[
                commonStyle.container,
                {
                  marginBottom: getHeightWidth(true, 80),
                  borderBottomLeftRadius: getHeightWidth(false, 14),
                  borderBottomRightRadius: getHeightWidth(false, 14),
                  backgroundColor: colors.color_white,
                },
              ]}>
              <View style={[commonStyle.marginHorizontal, { marginBottom: getHeightWidth(true, 80) }]}>
                <FlatList
                  data={
                    questionsRef.current[currentIndex] ? [questionsRef.current[currentIndex]] : []
                  }
                  renderItem={({ item, index }) => renderQuizItem({ item, index })}
                  keyExtractor={(item, index) => index.toString()}
                />

                <View>
                  {/* <FlatList
                    data={questionsRef.current[currentIndex]?.options || []}
                    renderItem={({ item, index }) =>
                      renderOptionItem({ item, index })
                    }
                    keyExtractor={(item, index) => index.toString()}
                  /> */}

                  {

                    questionsRef.current[currentIndex]?.options.some(option => option.questionImageUrl && option.questionImageUrl.trim() !== "") == true &&

                    // questionsRef.current[currentIndex]?.options[0].questionImageUrl != null &&  
                    <FlatList
                      style={{ paddingBottom: getHeightWidth(true, 10) }}
                      data={questionsRef.current[currentIndex]?.options || []}
                      numColumns={2}
                      renderItem={({ item, index }) =>
                        renderOptionItem(item, index, true, questionsRef.current[currentIndex]?.options.length)
                      }
                      keyExtractor={(item, index) => index.toString()}
                    />
                  }

                  {
                    questionsRef.current[currentIndex]?.options.some(option => option.questionImageUrl && option.questionImageUrl.trim() !== "") == false &&
                    <FlatList
                      style={{ paddingBottom: getHeightWidth(true, 10), }}
                      data={questionsRef.current[currentIndex]?.options || []}
                      numColumns={1}
                      renderItem={({ item, index }) =>
                        renderOptionItem(item, index, false, questionsRef.current[currentIndex]?.options.length)
                      }

                      keyExtractor={(item, index) => index.toString()}
                    />
                  }
                </View>

                {/* <View>
                    {isClick && (
                      <TouchableOpacity
                        onPress={() => {
                          getComments(quesId)
                        }}>
                        <View style={[styles.option_card, {flexDirection : 'row', alignItems : 'center', justifyContent : 'center'}]}>
                          <View style={[styles.view_comments, {}]}>
                            <Text style={styles.text_comments}>
                              {
                                `${commonString.lblViewComments}${' '}${commonString.opening_brace}${commentCount}${commonString.closing_brace}`
                              }
                            </Text>
                          </View>
                          <Image
                            source={imagePath.ic_right_arrow}
                            style = {styles.image_right_arrow}
                            resizeMode='cover'
                          />
                        </View>
                      </TouchableOpacity>
                    )}
  
                    {
                    isClick && 
                    (
                      <View>
                        <Text style={styles.lable_explanation}>
                          {commonString.lable_explanation}
                        </Text>
                        <Text style={styles.text_explation_value}>
                          {description}
                        </Text>
                      </View>
                    )
                    // <WebView
                    //     // originWhitelist={['*']}
                    //     source={{ html: description }}
                    // />
                    }
                  </View> */}
              </View>
            </ScrollView>
          )}

          {/* <DialogComment
              isLoading={isRefreshing}
              isVisible={showDialog}
              onClose={() => {
                setWriteComment('');
                setShowDialog(false);
              }}
              data={comments}
              onChange={setWriteComment}
              value={writeComment}
              userID={userInfo?.id}
              userInfo={userInfo}
              onPress={() => {
                if (isReply) {
                  console.log('ISPARENT', isParent);
                  console.log('QUESID', quesId);
                  console.log('parentId', parentId);
  
                  createComment({
                    userId: userInfo.id,
                    questionId: quesId,
                    comment: writeComment,
                    is_parent: isParent,
                    parentId: parentId,
                  });
                } else {
                  createComment({
                    userId: userInfo.id,
                    questionId: quesId,
                    comment: writeComment,
                    is_parent: 0,
                    parentId: 0,
                  });
                }
              }}
              onReply={onPressReply}
              showReplyView={isReply}
              onGetComment={() => getComments(quesId)}
            /> */}
          {isDataAvailable && <BottomViewWithTimer />}
          {/* {isDataAvailable && (
              <BottomViewForQuiz onBack={() => handleBack()} onNext={() => handleNext(false)} />
            )} */}
        </View>
      </View>

    </SafeAreaView>
  );
}

export default CreateExamQuizScreen;
