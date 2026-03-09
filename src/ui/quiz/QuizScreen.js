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
  Platform,
} from 'react-native';
import React, { Children, useEffect, useRef, useState } from 'react';
import { commonString } from '../../utils/commonStrings';
import { getHeightWidth, printLog, showAlert } from '../../utils/utility';
import imagePath from '../../utils/imagePath';
import styles from '../../styles/quizStyle';
import commonStyle from '../../styles/commonStyles';
import { colors } from '../../utils/theme';
import DialogComment from '../../components/DialogComment';
import BottomViewForQuiz from '../../components/BottomViewForQuiz';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import Loader from '../../components/Loader';
import { getStringMessage } from '../../utils/utility';
import * as session from '../../utils/session';
import CustomAlertDialog from '../../components/CustomAlertDialog';
import CustomDialog from '../../components/CustomDialog';
import { STACK } from '../../utils/constants';
import Video from '../../components/CompatVideo';
import ImageViewerDialogue from '../../components/ImageViewerDialogue';
import LongPressGraphics from '../../components/LongPressGraphics';

import Markdown from 'react-native-markdown-display';
import descriptionStyle from '../../styles/descriptionStyle';
import SpeakerButton from '../../components/SpeakerButton';

const QuizScreen = ({ navigation, route }) => {
  const [showDialog, setShowDialog] = useState(false);
  const [topicName, setTopicName] = useState('');
  const [isClick, setIsClick] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(route.params.currentIndex);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [questions, setQuestions] = useState([]);
  const questionRef = useRef();
  questionRef.current = questions
  const [description, setDescription] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isDataAvailable, setIsDataAvailable] = useState(true);
  const [userInfo, setUserInfo] = useState(null);
  const [comments, setCommentsArray] = useState([]);
  const [quesId, setQuesId] = useState('');
  const [parentId, setParentId] = useState('0');
  const [writeComment, setWriteComment] = useState('');
  const [isParent, setIsParent] = useState('0');
  const [isReply, setIsReply] = useState(false);

  const [commentCount, setCommentCount] = useState(0);
  const [isAlertLeaveDialogVisible, setAlertLeaveDialogVisible] = useState(false);

  const [isShowDontAskOpt, setShowDontAskOpt] = useState(false)
  const [dontAskAgainSessionValue, setDontAskAgainSessionValue] = useState(false);
  const [isCorrectOptExists, setCorrectOptExists] = useState(false)

  const [tempCount, setTempCount] = useState(0) //Prevent from multiple time UI Render
  const videoRef = useRef(null);

  const [isShowImagePreview, setShowImagePreview] = useState(false)
  const [imagePreviewURL, setImagePreviewURL] = useState('')

  const [isImageOption, setIsImageOption] = useState(false);

  //LongPressInfo
  const [isIntroModalVisible, setIsIntroModalVisible] = useState(false)

  const viewRef = useRef([]);
  const speakerButtonRef = useRef(null);
  const [imagePositions, setImagePositions] = useState(null)
  const imagePositionsRef = useRef();
  imagePositionsRef.current = imagePositions

  const formatOptionsText = (
    options = questionRef.current[currentIndex + 1]?.options,
  ) => {
    if (!options || options.length === 0) {
      return '';
    }
    return options
      .map((option, oIndex) => {
        let optText = option.questionImageText?.trim() || '';
        const optionLetter = String.fromCharCode(65 + oIndex); // A, B, C...

        // Remove existing labels like "A. ", "B) ", "C: " etc. at the start
        optText = optText.replace(/^[A-D][\.\:\)\-\s]+/, '').trim();

        return `<break time="0.5s"/> ${optionLetter} <break time="0.5s"/>: ${optText}`;
      })
      .filter(Boolean)
      .join('. ');
  };

  const [combinedText, setCombinedText] = useState(formatOptionsText(questionRef.current[currentIndex]?.options));

  useEffect(() => {
    setCombinedText(formatOptionsText(questionRef.current[currentIndex]?.options));
  }, [questions]);
  
  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
      printLog('userInfoo--->', response, true);
      setUserInfo(response);
    });

    session.setPrefData(session.SESSION_NAME.DASHBOARD_QUIZ_DATA, null, (data, response) => {
      printLog('DASHBOARD_QUIZ_DATA : Response : ', response, true)
    })

    session.getPrefData(session.SESSION_NAME.DONT_SHOW_AGAIN, (resType, response) => {
      printLog("Dont Ask Again Session Value : ", response, true)
      if (response != null && response != '' && response != undefined) {
        setShowDontAskOpt(response)
        setDontAskAgainSessionValue(response)
      }
    })

    console.log("Routes_QuizScreen: ----->", JSON.stringify(route.params))
    const { topicId, topicName } = route?.params;
    setTopicName(topicName);

    if (route.params?.questions != undefined) {
      setQuestions(JSON.parse(route.params?.questions))
    } else {
      getQuestionData({ topicId: topicId });
    }

  }, []);

  useEffect(() => {
    setTimeout(() => {
      if (viewRef.current != null) {
        questionRef.current[currentIndex]?.options?.forEach((_, index) => {
          const ref = viewRef.current[index];
          if (ref) {
            ref.measure((fx, fy, width, height, px, py) => {
              console.log(`Item ${index} width: ${width}`);
              console.log(`Item ${index} height: ${height}`);
              console.log(`Item ${index} X offset to frame: ${fx}`);
              console.log(`Item ${index} Y offset to frame: ${fy}`);
              console.log(`Item ${index} X offset to page: ${px}`);
              console.log(`Item ${index} Y offset to page: ${py}`);
              
             if(imagePositionsRef.current == null){
              setImagePositions({
                top: py,
                left: px,
                height: height,
                width: width
              })
              console.log("optionIndex---->",index,true)
             }
            });

            session.getPrefData(session.SESSION_NAME.IMAGE_INTRO,(resType,response)=>{
              if(response == null || response == '' || response == undefined){
                setTimeout(() => {
                  setIsIntroModalVisible(true)
                }, 500);
              }
            })
          }
        });
      }
    }, 1000);
  }, [questionRef.current, currentIndex]);



  useEffect(() => {

    if (questionRef.current.length > 0) {
      setQuesId(questionRef.current[currentIndex].questionId);
      handleHTMLCommentView();
    }
    setTempCount(1)
    printLog("QuizzzzzzScreen")

  }, [currentIndex])

  useEffect(() => {

    printLog("currentCount--->", tempCount, true)

  }, [tempCount])

  const getQuestionData = ({ topicId }) => {
    setIsRefreshing(true);

    const postBody = {
      topicId: topicId,
    };
    printLog('QuestionApiRequest--->', postBody, true);
    authRequest(apiPaths.LIST_QUESTIONS, postBody, true, false).then(response => {
      if (response.status == 1) {
        printLog('QuestionApiResponse--->', response.result, true);

        var arrQuestions = response.result;
        arrQuestions.map(item => {
          item.isAnsClicked = false,
            item.selectedOptionID = -1

          item.options.map(itemOptions => {
            itemOptions.isOptClicked = false
          })
        })

        printLog("Question List : ", arrQuestions);
        setQuestions(arrQuestions);
        // setIsRefreshing(false);
        setIsDataAvailable(response.result.length > 0);

        getCommentCount(arrQuestions[currentIndex].questionId)

      } else {
        setIsRefreshing(false);
      }
    }).catch(e => {
      console.log('QuestionApiError--->', e.message);
      setIsRefreshing(false);
      setIsDataAvailable(false);
    })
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
        setTempCount(1)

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
        getComments(quesId != '' ? quesId : questionRef.current[currentIndex].questionId, quesId);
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
      questionId: quesId != '' ? quesId : questionRef.current[currentIndex].questionId,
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

  const submitExamData = () => {



    // setIsRefreshing(true);
    // try {
    //   const postBody = {
    //     topicId: topicId,
    //   };
    //   printLog('QuestionApiRequest--->', postBody, true);
    //   authRequest(apiPaths.QUESTIONS, postBody, true, false).then(response => {
    //     if (response.status == 1) {
    //       printLog('QuestionApiResponse--->', response.result, true);

    //       var arrQuestions = response.result;
    //       arrQuestions.map(item => {
    //         item.isAnsClicked = false,
    //         item.selectedOptionID = -1
    //       })

    //       printLog("Question List : ", arrQuestions);
    //       setQuestions(arrQuestions);
    //       setIsRefreshing(false);
    //       setIsDataAvailable(response.result.length > 0);
    //     } else {
    //       setIsRefreshing(false);
    //     }
    //   });
    // } catch (e) {
    //   console.log('QuestionApiError--->', e.message);
    //   setIsRefreshing(false);
    //   setIsDataAvailable(false);
    // }
  }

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

    getCommentCount(questionRef.current[currentIndex].questionId)
  };

  const handleOptionClick = index => {

    printLog(`Question ID : ${questionRef.current[currentIndex].questionId}, Option ID : ${questionRef.current[currentIndex].options[index].id}`)

    const updatedData = questionRef.current.map((itemQues, indexQues) => {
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
              isOptClicked: itemOpt.isCorrectAnswer == '1' ? true : false
            }
          }

        })

        return {
          ...itemQues,
          isAnsClicked: true,
          selectedOptionID: questionRef.current[currentIndex].options[index].id,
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
    setQuesId(questionRef.current[currentIndex].questionId);
  };

  const handleHTMLCommentView = () => {
    const regex = /<[^>]*>/mgi
    const text = questionRef.current[currentIndex].description || ''
    const text_without_tags = text.replace(regex, "")

    setDescription(text_without_tags);
  }

  const OptionView = ({ text, index, onPress }) => {
    return (
      <TouchableOpacity 
        style={{ flex: 1, marginLeft: isImageOption ? index % 2 != 0 ? getHeightWidth(false, 20) : 0 : 0 }} 
        onPress={() => onPress()}
      >
        {/* <View style={styles.option_card}>
          <Text style={[styles.text_options]}>{text}</Text>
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
        onLongPress={() => {
          setImagePreviewURL(image)
          setShowImagePreview(true)
        }}
        ref={(ref) => (viewRef.current[index] = ref)}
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

  const RightAnswerView = ({ text, index, arrayLength, onPress }) => {
    const isEven = arrayLength % 2 == 0 ? true : false

    return (
      <TouchableOpacity style={{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: isImageOption ? index % 2 != 0 ? getHeightWidth(false, 20) : 0 : 0 }}>
        <View style={[styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
          <View style={styles.card_right_ans_lable}>
            <Text style={styles.lable_correct_ans}>
              {getStringMessage('lblCorrectAnswer')}
            </Text>
          </View>
        </View>

        {
          isImageOption &&
          <View style={[styles.right_ans_card, {
            height: getHeightWidth(true, 100),
            width: (Dimensions.get('screen').width - getHeightWidth(false, 60)) / 2,
          }]}>
            <Text style={styles.right_ans_text}>{text}</Text>
          </View>
        }

        {
          !isImageOption &&
          <View style={[styles.right_ans_card, { flex: 1 }]}>
            <Text style={styles.right_ans_text}>{text}</Text>
          </View>
        }

        {/* <View style={styles.right_ans_card}>
          <Text style={styles.right_ans_text}>{text}</Text>
        </View> */}
      </TouchableOpacity>
    );
  };

  const RightAnswerViewImage = ({ text, image, index, arrayLength, onPress }) => {
    const isEven = arrayLength % 2 == 0 ? true : false

    return (
      <TouchableOpacity
        style={[{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: index % 2 != 0 ? getHeightWidth(false, 20) : 0 }]}
      >
        <View style={[styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
          <View style={styles.card_right_ans_lable}>
            <Text style={styles.lable_correct_ans}>
              {getStringMessage('lblCorrectAnswer')}
            </Text>
          </View>
        </View>
        <View style={styles.right_ans_card}>
          {/* <Text style={styles.right_ans_text}>{text}</Text> */}
          <Image
            source={{ uri: image }}
            style={styles.commonImageAnsStyle}
            resizeMode='cover'
          />
          <TouchableOpacity
            style={[styles.commonImageAnsStyle, { position: 'absolute', backgroundColor: colors.color_parrot_green_borders_opacity }]}
            onLongPress={() => {
              setImagePreviewURL(image)
              setShowImagePreview(true)
            }}
          />
        </View>
      </TouchableOpacity>
    );
  };

  const WrongAnswerView = ({ text, index, arrayLength, onPress }) => {
    const isEven = arrayLength % 2 == 0 ? true : false
    return (
      <TouchableOpacity style={[{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: index % 2 != 0 ? getHeightWidth(false, 20) : 0 }]}>
        <View style={[ styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
          <View style={styles.card_your_ans_lable}>
            <Text style={styles.lable_your_ans}>
              {isCorrectOptExists ? getStringMessage('lblYourAnswer') : getStringMessage('lblCurrentAns')}
            </Text>
          </View>
        </View>
        {/* <View style={styles.wrong_ans_card}>
          <Text style={styles.wrong_ans_text}>{text}</Text>
        </View> */}
        {
          isImageOption &&
          <View style={[styles.wrong_ans_card, {
            height: getHeightWidth(true, 100),
            width: (Dimensions.get('screen').width - getHeightWidth(false, 60)) / 2,
          }]}>
            <Text style={styles.wrong_ans_text}>{text}</Text>
          </View>
        }

        {
          !isImageOption &&
          <View style={[styles.wrong_ans_card, { flex: 1 }]}>
            <Text style={styles.wrong_ans_text}>{text}</Text>
          </View>
        }
      </TouchableOpacity>
    );
  };

  const WrongAnswerViewImage = ({ text, index, image, onPress,arrayLength }) => {
   
    const isEven = arrayLength % 2 == 0 ? true : false
    
    return (
      <TouchableOpacity  style={[{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: index % 2 != 0 ? getHeightWidth(false, 20) : 0, }]}>
        <View style={ [styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
          <View style={[styles.card_your_ans_lable]}>
            <Text style={styles.lable_your_ans}>
              {isCorrectOptExists ? getStringMessage('lblYourAnswer') : getStringMessage('lblCurrentAns')}
            </Text>
          </View>
        </View>
        <View style={styles.wrong_ans_card}>
          {/* <Text style={styles.wrong_ans_text}>{text}</Text> */}
          <Image
            source={{ uri: image }}
            style={styles.commonImageAnsStyle}
            resizeMode='cover'
          />
          <TouchableOpacity
            style={[styles.commonImageAnsStyle, { position: 'absolute', backgroundColor: colors.color_marun_wrong_ans_opacity, }]}
            onLongPress={() => {
              setImagePreviewURL(image)
              setShowImagePreview(true)
            }}
          />
        </View>
      </TouchableOpacity>
    );
  };

  const renderOptionItem = (item, index, isImageOption, arrayLength) => {

    if (index == arrayLength - 1) {
      setIsImageOption(isImageOption)
      printLog("length---->", arrayLength, true)
      printLog("ImageOption---->", isImageOption, true)
    }

    if (item?.questionImageUrl != null) {

      if (item.isOptClicked) {
        if (item.isCorrectAnswer == 1) {
          return <RightAnswerViewImage text={item.questionImageText} index={index} image={item.questionImageUrl} arrayLength={arrayLength} />;
        } else {
          return <WrongAnswerViewImage text={item.questionImageText} index={index} image={item.questionImageUrl} arrayLength={arrayLength} />;
        }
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
        if (item.isCorrectAnswer == 1) {
          return <RightAnswerView text={item.questionImageText} index={index} arrayLength={arrayLength} />;
        } else {
          return <WrongAnswerView text={item.questionImageText} index={index} arrayLength={arrayLength} />;
        }
      } else {
        return (
          <OptionView
            text={item.questionImageText}
            index={index}
            onPress={() => handleOptionClick(index)}
          />
        );
      }
    }


  }

  function renderQuizItem({ item, index }) {

    printLog("Current Index :::::::: ", index, true)
    const data = item.options.find(itemOpt => { return itemOpt.isCorrectAnswer == '1' })
    const isCorrectAnsExists = typeof data === "object" ? true : false;
    printLog("IsCorrectAnswerExists :::::::::: ", isCorrectAnsExists, true)
    setCorrectOptExists(isCorrectAnsExists)
    const correctAnswerIndex = item.options.findIndex(option => option.isCorrectAnswer === 1);
const correctAnswerText = item.options[correctAnswerIndex]?.questionImageText;

const finalText = `<speak>${item.question}<break time="1s"/>${combinedText}<break time="1s"/> prawidłowa odpowiedź <break time="1s"/> ${String.fromCharCode(65 + correctAnswerIndex)}: ${correctAnswerText}</speak>`;
    // const finalText = "lorem ipsum dolor sit amet";
    return (
      <View style={{alignItems: 'center'}}>
        <SpeakerButton
          ref={speakerButtonRef}
          text={finalText}
          containerStyle={{
            position: 'absolute',
            right: getHeightWidth(false, 0),
            top: getHeightWidth(true, 10),
          }}
          iconStyle={{
            width: getHeightWidth(false, 20),
            height: getHeightWidth(false, 20),
          }}
          onFinishCallback={() => {
            if(currentIndex == questionRef.current.length - 1){
              return;
            }
            handleNext(false);
            setTimeout(() => {
              if (speakerButtonRef.current) {
                speakerButtonRef.current.play();
              }
            }, 2000);
          }}
        />
        <Text style={styles.style_question}>{item.question}</Text>

        {item.videoUrl != null ? (
          item.videoUrl.includes('.mp4') ? (
            <TouchableOpacity
              style={styles.commonImageQueContainerStyle}
              onPress={() => {
                setImagePreviewURL(item.videoUrl);
                setShowImagePreview(true);
              }}>
              <Video
                source={{uri: item.videoUrl}}
                ref={videoRef}
                onError={() => {
                  printLog('Error Loading Video!!!!');
                }}
                style={styles.commonImageQueStyle}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.commonImageQueContainerStyle}
              onPress={() => {
                setImagePreviewURL(item.videoUrl);
                setShowImagePreview(true);
              }}>
              <Image
                source={{uri: item.videoUrl}}
                style={styles.commonImageQueStyle}
                resizeMode="cover"
              />
            </TouchableOpacity>
          )
        ) : null}
      </View>
    );
  }

  const handleBack = () => {
    if (currentIndex > 0) {

      if (questionRef.current[currentIndex - 1].isAnsClicked) {
        setIsClick(true);
      }
      setCurrentIndex(currentIndex - 1);
      setTempCount(1)
      getCommentCount(questionRef.current[currentIndex - 1].questionId)
    }
    setCombinedText(formatOptionsText(questionRef.current[currentIndex - 1]?.options));
  };

  const handleNext = (isSkip) => {

    setIsClick(false);
    if (isSkip == false) {
      // if (questionRef.current[currentIndex]?.isAnsClicked == false) {
      //   showAlert(false, getStringMessage('lbl_select_one_option'));

      // } else {

      if (currentIndex < questionRef.current.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setTempCount(1)

      } else if (currentIndex == questionRef.current.length - 1) {
        printLog('Final Updated Data : ', questionRef.current, true);
        moveToResultScreen();
      }
      // }
    } else {
      if (currentIndex < questionRef.current.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setTempCount(1)

      } else if (currentIndex == questionRef.current.length - 1) {
        moveToResultScreen();
      }
    }

    if (currentIndex < questionRef.current.length - 1) {
      getCommentCount(questionRef.current[currentIndex + 1].questionId)
    }
    setCombinedText(formatOptionsText(questionRef.current[currentIndex + 1]?.options));

  };

  const moveToResultScreen = () => {

    var totalCorrectAnsCount = 0;

    questionRef.current.map(item => {
      if (item.isAnsClicked) {
        // var ansId = item.selectedOptionID;

        item.options.map(itemOpt => {
          if (itemOpt.isCorrectAnswer == 1 && itemOpt.id == item.selectedOptionID) {
            // correct Ans
            totalCorrectAnsCount += 1;
          }
        })
      }
    })

    printLog('Total Correct Ans : ', totalCorrectAnsCount)

    navigation.navigate(STACK.EXAM_RESULT, {
      totalQues: questionRef.current.length,
      totalCorrectAns: totalCorrectAnsCount
    })
  }

  const BottomViewWithTimer = () => {
    return (
      <View style={styles.bottom_view}>
        <Image style={styles.image_bottom} source={imagePath.img_mask_view} />
        <View style={styles.overlay}>
          <View style={styles.row_timer}>
            <TouchableOpacity onPress={handleBack}>
              <View style={styles.view_circle_back}>
                <View style={styles.style_align_justify_center}>
                  <Image
                    source={imagePath.ic_back}
                    style={styles.next_image}></Image>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity>
              <View style={styles.view_timer_circle}>
                <View style={styles.style_align_justify_center}>
                  <Image
                    style={styles.next_image}
                    source={imagePath.ic_home}></Image>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleNext(false)}>
              <View style={styles.view_circle_next}>
                <View style={styles.style_align_justify_center}>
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
    setAlertLeaveDialogVisible(false)

    var dashboardExamData = {
      topicId: route?.params.topicId,
      topicName: route?.params.topicName,
      currentIndex: currentIndex,
      questions: JSON.stringify(questionRef.current)
    }
    printLog("Leave : dashboardExamData : ", dashboardExamData)

    session.setPrefData(session.SESSION_NAME.DASHBOARD_QUIZ_DATA, JSON.stringify(dashboardExamData), (data, response) => {
      route.params.subItem != null ?
        // navigation.navigate(STACK.HOME_TOPICS, {subItem: route.params.subItem})
        navigation.goBack()
        :
        navigation.navigate(STACK.HOME_SCREEN)
    })

  }

  return (
    <SafeAreaView style={commonStyle.container}>
      <View style={[commonStyle.container]}>
        {/* <View style={commonStyle.overlay}> */}
        {/* </View> */}
        <LongPressGraphics
          isVisible={isIntroModalVisible}
          positions={imagePositionsRef.current}
          submitActionButton={() => {
            session.setPrefData(session.SESSION_NAME.IMAGE_INTRO, true, (resType, response) => {
              setIsIntroModalVisible(false)
            })
          }}
        />
        <Loader isVisible={isRefreshing} />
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
                <Text style={styles.lable_question}>{`${getStringMessage('lblQuestion')} ${currentIndex + 1}/${questionRef.current.length}`}</Text>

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
                      leaveQuiz();
                    } else {
                      setAlertLeaveDialogVisible(true)
                    }
                  }}
                  style={[styles.text_skip_View_style, { left: 10 }]}
                >
                  <Text style={styles.text_leave}>{getStringMessage('lblLeave')}</Text>
                </TouchableOpacity>

                {/* Topic Name */}
                <Text style={styles.text_heading} numberOfLines={2}>{topicName}</Text>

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
                  height: '100%'
                },
              ]}
              contentInsetAdjustmentBehavior="automatic"
              >
              <View style={[commonStyle.marginHorizontal, { marginBottom: getHeightWidth(true, 80) }]}>
                {tempCount == 1 && <View>
                  <FlatList
                    data={
                      questionRef.current[currentIndex] ? [questionRef.current[currentIndex]] : []
                    }
                    renderItem={({ item, index }) => renderQuizItem({ item, index })}
                    keyExtractor={(item, index) => index.toString()}
                  />


                  <View>
                    {/* <FlatList
                      data={questionRef.current[currentIndex]?.options || []}
                      renderItem={({ item, index }) =>
                        renderOptionItem({ item, index })
                      }
                      keyExtractor={(item, index) => index.toString()}
                    /> */}

                    {

                      questionRef.current[currentIndex]?.options.some(option => option.questionImageUrl && option.questionImageUrl.trim() !== "") == true &&

                      // questionRef.current[currentIndex]?.options[0].questionImageUrl != null &&  
                      <FlatList
                        style={{ paddingBottom: getHeightWidth(true, 10) }}
                        data={questionRef.current[currentIndex]?.options || []}
                        numColumns={2}
                        renderItem={({ item, index }) =>
                          renderOptionItem(item, index, true, questionRef.current[currentIndex]?.options.length)
                        }
                        keyExtractor={(item, index) => index.toString()}
                      />
                    }

                    {
                      questionRef.current[currentIndex]?.options.some(option => option.questionImageUrl && option.questionImageUrl.trim() !== "") == false &&
                      <FlatList
                        style={{ paddingBottom: getHeightWidth(true, 10), }}
                        data={questionRef.current[currentIndex]?.options || []}
                        numColumns={1}
                        renderItem={({ item, index }) =>
                          renderOptionItem(item, index, false, questionRef.current[currentIndex]?.options.length)
                        }

                        keyExtractor={(item, index) => index.toString()}
                      />
                    }

                  </View>
                </View>}

                <View>
                  {/* {isClick && ( */}
                  <TouchableOpacity
                    onPress={() => {
                      getComments(quesId != '' ? quesId : questionRef.current[currentIndex].questionId)
                    }}>
                    <View style={[styles.option_card, { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}>
                      <View style={[styles.view_comments, {}]}>
                        <Text style={styles.text_comments}>
                          {
                            `${getStringMessage('lblViewComments')}${' '}${commonString.opening_brace}${commentCount}${commonString.closing_brace}`
                          }
                        </Text>
                      </View>
                      <Image
                        source={imagePath.ic_right_arrow}
                        style={styles.image_right_arrow}
                        resizeMode='cover'
                      />
                    </View>
                  </TouchableOpacity>
                  {/* )} */}

                  {
                    isClick && description != '' ?
                      (
                        <View>
                          <Text style={styles.lable_explanation}>
                            {getStringMessage('lblExplanation')}
                          </Text>
                          <Text style={styles.text_explation_value}>
                            <Markdown style={Platform.OS==='ios'?{}:descriptionStyle}>
                              {description}
                            </Markdown>
                          </Text>
                        </View>
                      )
                      :
                      null
                    // <WebView
                    //     // originWhitelist={['*']}
                    //     source={{ html: description }}
                    // />
                  }
                </View>
              </View>
            </ScrollView>
          )}

          <DialogComment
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
                  questionId: quesId != '' ? quesId : questionRef.current[currentIndex].questionId,
                  comment: writeComment,
                  is_parent: isParent,
                  parentId: parentId,
                });
              } else {
                createComment({
                  userId: userInfo.id,
                  questionId: quesId != '' ? quesId : questionRef.current[currentIndex].questionId,
                  comment: writeComment,
                  is_parent: 0,
                  parentId: 0,
                });
              }
            }}
            onReply={onPressReply}
            showReplyView={isReply}
            onGetComment={() => getComments(quesId != '' ? quesId : questionRef.current[currentIndex].questionId)}
          />
          {/* {isDataAvailable && <BottomViewWithTimer />} */}
          {isDataAvailable && (
            <BottomViewForQuiz
              onBack={() => {
                handleBack()
              }}
              onNext={() => handleNext(false)}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default QuizScreen;

