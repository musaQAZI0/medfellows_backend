import {View, Text, FlatList, TouchableOpacity, TextInput} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import * as session from '../../utils/session';
import {getHeightWidth, printLog, showAlert} from '../../utils/utility';
import authRequest from '../../api/authRequest';
import {apiPaths} from '../../api/apiPath';
import {SafeAreaView} from 'react-native-safe-area-context';
import commonStyle from '../../styles/commonStyles';
import {colors} from '../../utils/theme';
import Loader from '../../components/Loader';
import Header from '../../components/Header';
import styles from '../../styles/questionsStyle';
import {STACK} from '../../utils/constants';
import {heightPercentageToDP as hp} from '../../utils/ResponsiveScreen';
import CustomButtonRound from '../../components/CustomButtonRound';
import imagePath from '../../utils/imagePath';
import SpeakerButton from '../../components/SpeakerButton';
import ttsService from '../../utils/TTSServiceCompat';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Import STRINGS
import { STRINGS } from '../../utils/strings';

var userInfo = {};

const QuestionsScreen = ({navigation, route}) => {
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
        // Zlokalizowany TTS
        const questionText = `${STRINGS.TTS_QUESTION} ${qIndex + 1}: ${item.question}`;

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

        // Zlokalizowany TTS
        const answerText = correctLetter
          ? `${STRINGS.TTS_CORRECT_ANSWER} to ${correctLetter}: ${correctText}`
          : `${STRINGS.TTS_CORRECT_ANSWER}: ${correctText}`;

        return `${questionText}. ${optionsText}. ${answerText}.`;
      })
      .join(' ');
  };

  // ... useEffect logic remains exactly the same ...

  const renderQuestionItem = ({item, index}) => {
    const isSpeaking = speakingQuestionIndex === index;
    return (
      <TouchableOpacity
        style={[
            styles.questionViewStyle,
            isSpeaking && {borderColor: colors.dark_blue, borderWidth: 2},
          ]}
        onPress={() => {
          if (searchText != '') {
            const arrQues = [item];
            navigation.navigate(STACK.HOME_SINGLE_QUES_QUIZ_SCREEN, {
              subName: route.params.subItem.subjectName,
              questions: arrQues,
            });
          } else {
            navigation.navigate(STACK.QUIZ, {
              topicId: route.params.topicId,
              topicName: route.params.topicName,
              subItem: route.params.subItem,
              currentIndex: index,
            });
          }
        }}>
        <Text style={styles.questionTextStyle}>{item.question}</Text>
      </TouchableOpacity>
    );
  };

  const renderListHeader = () => {
    return (
      <View style={{flex: 1}}>
        {leaveExamData != null ? (
          <View style={[styles.resumeViewStyle, {}]}>
            <Text style={[styles.resumeDescTextStyle, {flex: 8}]}>
              {/* Dynamiczne zastępowanie ## */}
              {STRINGS.RESUME_QUIZ_MSG.replace('##', `${leaveExamData.topicName}`)}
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
              <Text style={styles.resumeBtnTextStyle}>{STRINGS.RESUME_BTN}</Text>
            </TouchableOpacity>
          </View>
        ) : null}
        <View style={styles.headerButtonRow}>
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
            <Text style={styles.lblBeginTextStyle}>{STRINGS.START_FROM_BEGINNING}</Text>
          </TouchableOpacity>

          <SpeakerButton
            mode="chunked"
            text={getCombinedQuestionText()}
            onChunkSpeak={() => {
              const chunks = filteredData.map((item) => {
                const optionsText = item.options
                  .map((option, oIndex) => {
                    const optText = option.questionImageText?.trim();
                    return optText ? `${String.fromCharCode(65 + oIndex)}: ${optText}` : '';
                  }).filter(Boolean).join('. ');

                const correctOption = item.options.find(opt => opt.isCorrectAnswer);
                const correctText = correctOption?.questionImageText?.trim() || '';
                const correctLabel = item.options.findIndex(o => o === correctOption);
                const correctLetter = correctLabel >= 0 ? String.fromCharCode(65 + correctLabel) : '';

                // Zlokalizowany TTS w chunkach
                const answerText = correctLetter
                  ? `... ${STRINGS.TTS_CORRECT_ANSWER} ${correctLetter}: ${correctText}`
                  : `... ${STRINGS.TTS_CORRECT_ANSWER}: ${correctText}`;

                return `${item.question}. ${optionsText}. ${answerText}. `;
              });

              setSpeakingQuestionIndex(0);
              flatListRef.current?.scrollToIndex({ index: 0, animated: true, viewPosition: 0.5 });

              ttsService.stop().then(() => {
                ttsService.speakInChunks(chunks, async index => {
                    setSpeakingQuestionIndex(index);
                    flatListRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
                    await AsyncStorage.setItem(`ttsProgress:${route.params.topicId}`, JSON.stringify({ questionIndex: index, timestamp: Date.now() }));
                  },
                  () => setSpeakingQuestionIndex(null),
                  speakingQuestionIndex ?? 0,
                );
              });
            }}
          />
        </View>

        <Text style={[styles.lblBeginTextStyle, styles.orLabelStyle]}>
          {STRINGS.OR_LABEL}
        </Text>

        {showSearchTextInput && (
          <View style={{marginBottom: hp(1)}}>
            <TextInput
              style={styles.lblSearchStyle}
              placeholder={STRINGS.SEARCH_PLACEHOLDER}
              placeholderTextColor={colors.color_gray_placeholder}
              onChangeText={setSearchText}
              value={searchText}
            />
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>
      <Loader isVisible={isRefreshing} />
      <Header
        heading={STRINGS.QUESTIONS_HEADER}
        isShowBackButton={true}
        onBack={() => navigation.goBack()}
      />

      {questions.length > 0 ? (
        <View style={{ flex: 1 }}>
          <FlatList
            ref={flatListRef}
            initialNumToRender={10}
            showsVerticalScrollIndicator={false}
            style={styles.flatListStyle}
            data={filteredData}
            renderItem={renderQuestionItem}
            keyExtractor={(item, index) => index.toString()}
            onViewableItemsChanged={onViewableItemsChanged}
            ListHeaderComponent={renderListHeader()}
          />
        </View>
      ) : (
        <View style={commonStyle.empty_view}>
          <Text style={commonStyle.text_empty_view}>{STRINGS.NO_DATA_AVAILABLE}</Text>
        </View>
      )}

      {questions.length > 0 && isShowSearchView && (
        <View style={styles.fabStyle}>
          <CustomButtonRound
            imageIcon={showSearchTextInput ? imagePath.ic_close : imagePath.ic_search}
            onPress={() => {
              if (!showSearchTextInput) flatListRef.current.scrollToIndex({index: 0, animated: true});
              setShowSearchTextInput(!showSearchTextInput);
            }}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default QuestionsScreen;
