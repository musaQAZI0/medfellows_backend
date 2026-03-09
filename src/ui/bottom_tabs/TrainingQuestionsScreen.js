import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import * as session from '../../utils/session';
import {getHeightWidth, getStringMessage, printLog} from '../../utils/utility';
import authRequest from '../../api/authRequest';
import {apiPaths} from '../../api/apiPath';
import {SafeAreaView} from 'react-native-safe-area-context';
import commonStyle from '../../styles/commonStyles';
import {colors, fontSize, fontWeight} from '../../utils/theme';
import Loader from '../../components/Loader';
import Header from '../../components/Header';
import {commonString} from '../../utils/commonStrings';
import styles from '../../styles/questionsStyle';
import {STACK} from '../../utils/constants';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from '../../utils/ResponsiveScreen';
import CustomButtonRound from '../../components/CustomButtonRound';
import imagePath from '../../utils/imagePath';
import ttsService from '../../utils/TTSServiceCompat';
import SpeakerButton from '../../components/SpeakerButton';
import {useFocusEffect} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

var userInfo = {};

const TrainingQuestionsScreen = ({navigation, route}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [showSearchTextInput, setShowSearchTextInput] = useState(false);
  const [isShowSearchView, setShowSearchView] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [speakingQuestionIndex, setSpeakingQuestionIndex] = useState(null);

  const [leaveExamData, setLeaveExamData] = useState(null);

  const flatListRef = useRef(null);

  const getCombinedQuestionText = () => {
    if (!Array.isArray(filteredData)) return '';

    return filteredData
      .map((item, qIndex) => {
        const questionText = `Question ${qIndex + 1}: ${item.question}`;

        const optionsText = item.options
          .map(option => {
            const alreadyLabeled = /^[A-Z]\.\s/.test(
              option.questionImageText.trim(),
            );
            return alreadyLabeled ? option.questionImageText.trim() : '';
          })
          .filter(text => text !== '')
          .join('. ');

        const correctOption = item.options.find(opt => opt.isCorrectAnswer);
        const correctText = correctOption?.questionImageText?.trim() || '';
        const correctLabelMatch = correctText.match(/^([A-Z])\.\s/);
        const correctLetter = correctLabelMatch ? correctLabelMatch[1] : '';

        const answerText = correctLetter
          ? `Correct answer is ${correctLetter}: ${correctText}`
          : `Correct answer: ${correctText}`;

        return `${questionText}. ${optionsText}. ${answerText}.`;
      })
      .join(' ');
  };

useEffect(() => {
  const syncTTSProgress = async () => {
    const currentTopicId = route.params.topicId;
    try {
      const saved = await AsyncStorage.getItem(`ttsProgress:`);

      if (saved) {
        const { questionIndex, topicId: savedTopicId } = JSON.parse(saved);

        if (savedTopicId !== currentTopicId) {
          await AsyncStorage.removeItem(`ttsProgress:`);
          setSpeakingQuestionIndex(null);
          return;
        }

        // If there is a saved index, set it
        if (typeof questionIndex === 'number') {
          setSpeakingQuestionIndex(questionIndex);
        }
      } else {
        // If no progress is found, set the question index to 0 (or default)
        setSpeakingQuestionIndex(null);
      }
    } catch (e) {
      console.error('Failed to load TTS progress:', e);
    }

    // Now, save the current topic's progress to AsyncStorage
    // await AsyncStorage.setItem(
    //   `ttsProgress:`,
    //   JSON.stringify({
    //     questionIndex: speakingQuestionIndex, // assuming you are using this value here
    //     timestamp: Date.now(),
    //     topicId: currentTopicId,
    //   })
    // );
  };

  syncTTSProgress();
}, [route.params.topicId]);

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
      printLog('userInfoo--->', response, true);
      userInfo = response;
    });
    const {topicId, topicName} = route?.params;
    getQuestionData({topicId: topicId});
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      ttsService.stop();
      return () => {
        ttsService.stop();
      };
    }, []),
  );

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      session.getPrefData(
        session.SESSION_NAME.DASHBOARD_QUIZ_DATA,
        (resType, response) => {
          // printLog("Create Exam Quiz Data : ", JSON.parse(response), true)
          if (response != undefined) {
            // printLog("Dashboard Exam Quiz Data : ", JSON.parse(response), true)
            setLeaveExamData(JSON.parse(response));
          }
        },
      );
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (showSearchTextInput == false) {
      setSearchText('');
    }
  }, [showSearchTextInput]);

  useEffect(() => {
    printLog('Filtered!!!!!');
    const filteredData = questions.filter(item =>
      item.question.toLowerCase().includes(searchText.toLowerCase()),
    );
    if (searchText === '') {
      return setFilteredData(questions);
    }
    setFilteredData(filteredData);
  }, [searchText]);

  const onViewableItemsChanged = ({viewableItems, changed}) => {
    const lastIndex = viewableItems.length - 1;
    if (questions.length == viewableItems[lastIndex]?.index + 1) {
      setShowSearchView(false);
    } else {
      setShowSearchView(true);
    }
  };

  const getQuestionData = ({topicId}) => {
    setIsRefreshing(true);

    const postBody = {
      topicId: topicId,
    };
    printLog('TrainingQuestionApiRequest--->', postBody, true);
    authRequest(apiPaths.LIST_QUESTIONS, postBody, true, false)
      .then(response => {
        if (response.status == 1) {
          setQuestions(response.result);
          setIsRefreshing(false);

          setFilteredData(response.result);
        } else {
          setIsRefreshing(false);
        }
      })
      .catch(e => {
        console.log('QuestionApiError--->', e.message);
        setIsRefreshing(false);
      });
  };

  const renderQuestionItem = ({item, index}) => {
    const isSpeaking = speakingQuestionIndex === index;
    return (
      <>
        <TouchableOpacity
          style={[
            styles.questionViewStyle,
            isSpeaking && {borderColor: colors.dark_blue, borderWidth: 2},
          ]}
          onPress={() => {
            printLog(
              `Topic ID : ${route.params.topicId}, Topic Name : ${route.params.topicName}, currentIndex : ${index}`,
            );

            if (searchText != '') {
              const arrQues = [];
              arrQues.push(item);

              navigation.navigate(STACK.HOME_SINGLE_QUES_QUIZ_SCREEN, {
                subName: route.params.subItem.subjectName,
                questions: arrQues,
              });
            } else {
              navigation.navigate(STACK.TRAINING_QUIZ_SCREEN, {
                topicId: route.params.topicId,
                topicName: route.params.topicName,
                subItem: route.params.subItem,
                currentIndex: index,
              });
            }
          }}>
          <Text style={styles.questionTextStyle}>{item.question}</Text>
        </TouchableOpacity>
      </>
    );
  };

  const renderListHeader = () => {
    return (
      <View style={{flex: 1}}>
        {leaveExamData != null ? (
          <View style={[styles.resumeViewStyle, {}]}>
            <Text style={[styles.resumeDescTextStyle, {flex: 8}]}>
              {getStringMessage('lblResumeTopicQuiz').replace(
                '##',
                `${leaveExamData.topicName}`,
              )}
            </Text>
            <TouchableOpacity
              style={[styles.resumeBtnViewStyle, {flex: 2}]}
              onPress={() => {
                navigation.navigate(STACK.QUIZ, {
                  topicId: leaveExamData.topicId,
                  topicName: leaveExamData.topicName,
                  subItem: null,
                  currentIndex: leaveExamData.currentIndex,
                  questions: leaveExamData.questions,
                });
              }}>
              <Text style={styles.resumeBtnTextStyle}>
                {getStringMessage('lblResume')}
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: getHeightWidth(true, 10),
          }}>
          <TouchableOpacity
            style={[styles.btnBeginViewStyle, commonStyle.shadowRound]}
            onPress={() => {
              navigation.navigate(STACK.QUIZ, {
                topicId: route.params.topicId,
                topicName: route.params.topicName,
                subItem: route.params.subItem,
                currentIndex: 0,
              });
            }}>
            <Text style={styles.lblBeginTextStyle}>
              {getStringMessage('lblContinueFromBeginning')}
            </Text>
          </TouchableOpacity>
          <SpeakerButton
            mode="chunked"
            text={getCombinedQuestionText()}
            containerStyle={{
              position: 'relative',
              marginTop: getHeightWidth(true, 10),
            }}
            onChunkSpeak={() => {
              const chunks = filteredData.map((item, qIndex) => {
                const questionText = `${item.question}`;

                const optionsText = item.options
                  .map((option, oIndex) => {
                    const optText = option.questionImageText?.trim();
                    return optText
                      ? `${String.fromCharCode(65 + oIndex)}: ${optText}`
                      : '';
                  })
                  .filter(Boolean)
                  .join('. ');

                const correctOption = item.options.find(
                  opt => opt.isCorrectAnswer,
                );
                const correctText =
                  correctOption?.questionImageText?.trim() || '';
                const correctLabel = item.options.findIndex(
                  o => o === correctOption,
                );
                const correctLetter =
                  correctLabel >= 0
                    ? String.fromCharCode(65 + correctLabel)
                    : '';

                const answerText = correctLetter
                  ? `... prawidłowa odpowiedź ${correctLetter}: ${correctText}`
                  : `... prawidłowa odpowiedź: ${correctText}`;

                return `${questionText}. ${optionsText}. ${answerText}. `;
              });

              setSpeakingQuestionIndex(0);
              flatListRef.current?.scrollToIndex({
                index: 0,
                animated: true,
                viewPosition: 0.5,
              });

              ttsService.stop().then(() => {
                ttsService.speakInChunks(
                  chunks,
                  async index => {
                    setSpeakingQuestionIndex(index);
                    flatListRef.current?.scrollToIndex({
                      index,
                      animated: true,
                      viewPosition: 0.5,
                    });
                    // Save current progress in AsyncStorage
                    await AsyncStorage.setItem(
                      `ttsProgress:`,
                      JSON.stringify({
                        questionIndex: index,
                        timestamp: Date.now(),
                        topicId: route.params.topicId,
                      }),
                    );
                  },
                  () => setSpeakingQuestionIndex(null),
                  speakingQuestionIndex ?? 0,
                );
              });
            }}
          />
        </View>

        <Text
          style={[
            styles.lblBeginTextStyle,
            {
              alignSelf: 'center',
              color: colors.dark_blue,
              marginBottom: getHeightWidth(true, 10),
              marginTop: getHeightWidth(true, 5),
            },
          ]}>
          OR
        </Text>
        {showSearchTextInput ? (
          <View style={[{marginBottom: hp(1)}]}>
            <TextInput
              style={styles.lblSearchStyle}
              placeholder={getStringMessage('lbl_search')}
              keyboardType={'default'}
              placeholderTextColor={colors.color_gray_placeholder}
              onChangeText={text => setSearchText(text)}
              value={searchText}
            />
          </View>
        ) : null}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>
      <Loader isVisible={isRefreshing} />

      <Header
        heading={getStringMessage('lblQuestions')}
        isShowBackButton={true}
        onBack={() => navigation.goBack()}
      />

      {questions.length > 0 ? (
        <View>
          <FlatList
            bounces={false}
            ref={flatListRef}
            initialNumToRender={100}
            showsVerticalScrollIndicator={false}
            style={[
              commonStyle.marginHorizontal,
              {
                marginTop: getHeightWidth(true, 10),
                marginBottom: getHeightWidth(true, 10),
              },
            ]}
            data={filteredData}
            renderItem={({item, index}) => renderQuestionItem({item, index})}
            keyExtractor={(item, index) => index.toString()}
            viewabilityConfig={{
              itemVisiblePercentThreshold: 50,
            }}
            onViewableItemsChanged={onViewableItemsChanged}
            ListHeaderComponent={renderListHeader()}
          />
        </View>
      ) : (
        <View style={commonStyle.empty_view}>
          <Text style={commonStyle.text_empty_view}>
            {getStringMessage('lbl_no_data_available')}
          </Text>
        </View>
      )}

      {questions.length > 0 && isShowSearchView ? (
        <View
          style={[
            styles.searchContainerStyle,
            {position: 'absolute', bottom: 10, right: 20},
          ]}>
          <CustomButtonRound
            imageIcon={
              showSearchTextInput ? imagePath.ic_close : imagePath.ic_search
            }
            onPress={() => {
              showSearchTextInput
                ? setTimeout(() => {
                    flatListRef.current.scrollToIndex({
                      index: 0,
                      animated: true,
                    });
                  }, 500)
                : flatListRef.current.scrollToIndex({index: 0, animated: true});
              setShowSearchTextInput(!showSearchTextInput);
            }}
          />
        </View>
      ) : null}
    </SafeAreaView>
  );
};

export default TrainingQuestionsScreen;

