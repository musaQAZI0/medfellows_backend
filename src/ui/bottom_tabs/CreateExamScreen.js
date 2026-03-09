import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
  TextInput,
  Modal,
  FlatList,
  Keyboard,
} from 'react-native';
import React, {useState, useCallback, useEffect, useRef} from 'react';
import {
  getHeightWidth,
  printLog,
  showAlert,
} from '../../utils/utility';
import commonStyle from '../../styles/commonStyles';
import imagePath from '../../utils/imagePath';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import styles from '../../styles/createExamStyle';
import {colors, fontSize} from '../../utils/theme';
import DialogExamTopic from '../../components/DialogExamTopic';
import authRequest from '../../api/authRequest';
import {apiPaths} from '../../api/apiPath';
import * as session from '../../utils/session';
import CustomAlertDialog from '../../components/CustomAlertDialog';
import CustomDialog from '../../components/CustomDialog';
import { STACK } from '../../utils/constants';
import { STRINGS } from '../../utils/strings'; //

const CreateExamScreen = ({navigation}) => {
  const [examTitle, setExamTitle] = useState('');
  const [noOfQuestion, setNoOfQuestion] = useState('');
  const [duration, setDuration] = useState('');

  const [category, setCategory] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);

  const [isOpenTopicsDialog, setIsOpenTopicsDialog] = useState(false);
  const [isOpenSubjectDialog, setIsOpenSubjectDialog] = useState(false);
  const [isOpenSubjectTopicDialog, setIsOpenSubjectTopicDialog] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const isRefreshingRef = useRef()
  isRefreshingRef.current = isRefreshing

  const [selectedTopicIDs, setSelectedTopicIDs] = useState('');
  const [isAlertDialogVisible, setAlertDialogVisible] = useState(false);
  const [createExamSuccessMsg, setCreateExamSuccessMsg] = useState('');
  const [examData, setExamData] = useState({});
  const [topicData, setTopicData] = useState('');

  const [isPurchasePopUpVisible, setIsPurchasePopUpVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      session.getPrefData(
        session.SESSION_NAME.USER_INFO,
        (resType, response) => {
          setUserInfo(response);
          getCategory(response.id)
        },
      );
    });
    return (() => unsubscribe());
  }, []);

  useEffect(() => {
    var strData = ''
    if (selectedTopicIDs != '') {
      const array = selectedTopicIDs.split(',');
      array.map(topicID => {
        topics.map(itemTopic => {
          if (topicID == itemTopic.id) {
            strData == '' ? strData += `${itemTopic.topicName}` : strData += `, ${itemTopic.topicName}`
          }
        })
      })
    }
    setTopicData(strData)
  },[selectedTopicIDs])

  const getCategory = async (userID) => {
    if (!isRefreshingRef.current) setIsRefreshing(true);
    authRequest(apiPaths.CATEGORY, {userId : userID}, true, false).then(response => {
      if (response.status == 1) {
        setIsRefreshing(false);
        setCategory(response.result)
      } else {
        setIsRefreshing(false);
      }
    }).catch(() => setIsRefreshing(false));
  };

  const getSubjects = async (categoryID) => {
    if (!isRefreshingRef.current) setIsRefreshing(true);
    authRequest(apiPaths.SUBJECTS, {userId : userInfo.id, catId : categoryID}, true, false).then(response => {
      if (response.status == 1) {
        setIsRefreshing(false);
        if (response.result != undefined) {
          setSubjects(response.result.map(item => ({...item, isSelected : false})))
          setIsOpenSubjectDialog(true);
        }
      } else {
        showAlert(false, response.message);
        setIsRefreshing(false);
      }
    }).catch(() => setIsRefreshing(false));
  };

  const getTopics = async (subjectsIDs) => {
    if (!isRefreshingRef.current) setIsRefreshing(true);
    authRequest(apiPaths.EXAM_TOPICS, {subjectId : subjectsIDs}, true, false).then(response => {
      if (response.status == 1) {
        setIsRefreshing(false);
        if (response.result != undefined) {
          setTopics(response.result.map(item => ({...item, isSelected : false})))
          setIsOpenSubjectTopicDialog(true);
        }
      } else {
        setIsRefreshing(false);
        setTimeout(() => showAlert(false, response.message), 600);
      }
    }).catch(() => setIsRefreshing(false));
  };

  const handleSubClick = useCallback(id => {
    setSubjects(subjects.map(item => item.id == id ? {...item, isSelected : !item.isSelected} : item))
  }, [subjects]);

  const handleSelectedSubjects = () => {
    var strSubjectIDs = '';
    subjects.map(item => {
      if (item.isSelected) strSubjectIDs == "" ? strSubjectIDs += `${item.id}` : strSubjectIDs += `,${item.id}`
    })
    if (strSubjectIDs == "") {
      showAlert(false, STRINGS.ERR_SELECT_SUBJECT)
    } else {
      setTimeout(() => getTopics(strSubjectIDs), 200);
    }
  }

  const handleSubTopicClick = useCallback(id => {
    setTopics(topics.map(item => item.id == id ? {...item, isSelected : !item.isSelected} : item))
  }, [topics]);

  const handleSelectedTopics = () => {
    var strTopicsIDs = '';
    topics.map(item => {
      if (item.isSelected) strTopicsIDs == "" ? strTopicsIDs += `${item.id}` : strTopicsIDs += `,${item.id}`
    })
    if (strTopicsIDs == "") {
      showAlert(false, STRINGS.ERR_SELECT_TOPIC)
    } else {
      setSelectedTopicIDs(strTopicsIDs);
    }
  }

  const isValidate = () => {
    if (examTitle.trim().length === 0) {
      showAlert(false, STRINGS.ERR_ENTER_TITLE);
      return false;
    }
    if (noOfQuestion.trim().length === 0) {
      showAlert(false, STRINGS.ERR_ENTER_QUES_NO);
      return false;
    }
    if (duration.trim().length === 0) {
      showAlert(false, STRINGS.ERR_ENTER_DURATION);
      return false;
    }
    if (isNaN(duration.trim()) || parseInt(duration.trim()) <= 0) {
      showAlert(false, STRINGS.ERR_VALID_DURATION);
      return false;
    }
    if (selectedTopicIDs == '') {
      showAlert(false, STRINGS.ERR_SELECT_EXAM_TOPIC);
      return false;
    }
    return true;
  };

  const handleCreateExam = async (data) => {
    if (!isRefreshingRef.current) setIsRefreshing(true);
    const postBody = {
      cust_id: data.userId,
      title: data.examTitle,
      question_total: data.noOfQuestion,
      duration_minutes: data.duration,
      topics: data.topics,
    };
    authRequest(apiPaths.CREATE_EXAM, postBody, true, false).then(response => {
      if (response.status == 1) {
        setExamData(response.result)
        if (response.result.exam.exam_details.question_total != 0) {
          navigation.navigate(STACK.CREATE_EXAM_QUIZ_SCREEN, {
            examData : response.result,
            currentIndex : 0,
            questions : null,
            timeLeftSec : 0
          })
        } else {
          setCreateExamSuccessMsg(response.message)
          setAlertDialogVisible(true)
        }
        setIsRefreshing(false);
      } else {
        showAlert(false, response.message);
        setIsRefreshing(false);
      }
    }).catch(() => setIsRefreshing(false));
  };

  const dialogSubjects = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const filteredSubjects = subjects.filter(subject =>
      subject.subjectName.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    return (
      <Modal transparent animationType="slide" visible={isOpenSubjectDialog}>
        <View style={styles.dialog_container}>
          <View style={styles.dialog_card_view}>
            <View style={[commonStyle.marginHorizontal, {flex : 1}]}>
              <Text style={styles.dialog_header}>{STRINGS.SELECT_SUBJECTS}</Text>
              <View style={{flex : 1}}>
                <View style={[styles.editText, {marginTop: getHeightWidth(true, 20), marginBottom: getHeightWidth(true, 5)}]}>
                  <View style={styles.row}>
                    <Image source={imagePath.ic_search} style={styles.image_search} />
                    <TextInput
                      style={{fontSize: fontSize.px_18, marginLeft: getHeightWidth(false, 12)}}
                      placeholder={STRINGS.SEARCH}
                      placeholderTextColor={colors.color_gray_placeholder}
                      onChangeText={setSearchQuery}
                      value={searchQuery}
                    />
                  </View>
                </View>
                <FlatList
                  style={{flex : 1}}
                  data={filteredSubjects}
                  renderItem={({item}) => (
                    <TouchableOpacity style={[styles.editText, {flexDirection : 'row', alignItems : 'center'}]} onPress={() => handleSubClick(item.id)}>
                      <Text style={styles.dialog_text}>{item.subjectName}</Text>
                      <Image source={item.isSelected ? imagePath.img_selected_checkbox : imagePath.img_checkbox} style={styles.image_checkbox} resizeMode='contain' />
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item, index) => index.toString()}
                />
              </View>
              <View style={{marginTop: getHeightWidth(true, 20)}}>
                <View style={styles.subject_dialog_row}>
                  <TouchableOpacity onPress={() => {setIsOpenSubjectDialog(false); setIsOpenTopicsDialog(true);}}>
                    <View style={styles.btn_back}><Text style={styles.btn_text}>{STRINGS.BACK}</Text></View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => {setSearchQuery(''); setIsOpenSubjectDialog(false); handleSelectedSubjects()}}>
                    <View style={[styles.btn_back, {backgroundColor: colors.violate_blue}]}><Text style={[styles.btn_text, {color: colors.color_white}]}>{STRINGS.NEXT}</Text></View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  const dialogSubjectTopic = () => {
    const [searchSubTopicQuery, setSearchSubTopicQuery] = useState('');
    const filteredSubjectTopics = topics.filter(topic => topic.topicName.toLowerCase().includes(searchSubTopicQuery.toLowerCase()));
    return (
      <Modal transparent animationType="slide" visible={isOpenSubjectTopicDialog}>
        <View style={styles.dialog_container}>
          <View style={[styles.dialog_card_view, {maxHeight : getHeightWidth(false, 500)}]}>
            <View style={[commonStyle.marginHorizontal, {flex : 1}]}>
              <Text style={styles.dialog_header}>{STRINGS.SELECT_TOPICS}</Text>
              <View style={{flex : 1}}>
                <View style={[styles.editText, {marginTop: getHeightWidth(true, 20), marginBottom: getHeightWidth(true, 5)}]}>
                  <View style={styles.row}>
                    <Image source={imagePath.ic_search} style={styles.image_search} />
                    <TextInput
                      style={{fontSize: fontSize.px_18, marginLeft: getHeightWidth(false, 12)}}
                      placeholder={STRINGS.SEARCH}
                      placeholderTextColor={colors.color_gray_placeholder}
                      onChangeText={setSearchSubTopicQuery}
                      value={searchSubTopicQuery}
                    />
                  </View>
                </View>
                <FlatList
                  style = {{maxHeight : getHeightWidth(false, 300)}}
                  data={filteredSubjectTopics}
                  renderItem={({item}) => (
                    <TouchableOpacity onPress={() => handleSubTopicClick(item.id)}>
                      <View style={styles.editText}>
                        <View style={styles.row}>
                          <Text style={styles.dialog_text}>{item.topicName}</Text>
                          <Image source={item.isSelected ? imagePath.img_selected_checkbox : imagePath.img_checkbox} style={styles.image_checkbox} />
                        </View>
                      </View>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item, index) => index.toString()}
                />
              </View>
              <View style={{marginTop: getHeightWidth(true, 20)}}>
                <View style={styles.subject_dialog_row}>
                  <TouchableOpacity onPress={() => {setIsOpenSubjectTopicDialog(false); setIsOpenSubjectDialog(true);}}>
                    <View style={styles.btn_back}><Text style={styles.btn_text}>{STRINGS.BACK}</Text></View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => {setIsOpenSubjectTopicDialog(false); handleSelectedTopics(); setSearchSubTopicQuery("");}}>
                    <View style={[styles.btn_back, {backgroundColor: colors.violate_blue}]}><Text style={[styles.btn_text, {color: colors.color_white}]}>{STRINGS.SAVE}</Text></View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>
      <ImageBackground source={imagePath.img_top_background} style={styles.top_bar_image}>
        <Text style={styles.top_bar_lable}>{STRINGS.CREATE_EXAM_HEADER}</Text>
      </ImageBackground>

      <View>
        <CustomAlertDialog
          header={STRINGS.CREATE_EXAM_HEADER}
          message={createExamSuccessMsg}
          isVisible={isAlertDialogVisible}
          onPress={() => setAlertDialogVisible(false)}
          firstBtnText={STRINGS.OK}
          isShowSecondBtn = {false}
        />
        <DialogExamTopic
          isVisible={isOpenTopicsDialog}
          data={category}
          onClose={() => setIsOpenTopicsDialog(false)}
          onPressDialogitem={(item) => {
            setIsOpenTopicsDialog(false);
            setTimeout(() => getSubjects(item.levelId), 200);
          }}
        />
        <CustomDialog
          isVisible={isPurchasePopUpVisible}
          mainLableText={STRINGS.PURCHASE_DESC}
          firstButtonText={STRINGS.PURCHASE}
          secondButtonText={STRINGS.CANCEL}
          onSecondButtonClick={() => setIsPurchasePopUpVisible(false)}
          onFirstButtonClick={() => {setIsPurchasePopUpVisible(false); navigation.navigate(STACK.HOME_SCREEN)}}
        />
        {dialogSubjects()}
        {dialogSubjectTopic()}
      </View>

      <View style={[styles.card_view, {paddingHorizontal : getHeightWidth(false,20), paddingVertical: getHeightWidth(true, 30)}]}>
        <CustomTextInput
            label={STRINGS.EXAM_TITLE_LABEL}
            placeHolder={STRINGS.ENTER_EXAM_TITLE_PLACEHOLDER}
            value={examTitle}
            setValue={setExamTitle}
        />
        <CustomTextInput
          label={STRINGS.NO_OF_QUES_LABEL}
          placeHolder={STRINGS.ENTER_NO_OF_QUES_PLACEHOLDER}
          value={noOfQuestion}
          setValue={setNoOfQuestion}
          marginTop={getHeightWidth(true, 15)}
          keyboardType={'numeric'}
        />
        <CustomTextInput
          label={STRINGS.DURATION_LABEL}
          placeHolder={STRINGS.ENTER_DURATION_PLACEHOLDER}
          value={duration}
          setValue={setDuration}
          marginTop={getHeightWidth(true, 15)}
          keyboardType={'numeric'}
        />
        <Text style={styles.editTextLable}>{STRINGS.TOPICS_LABEL}</Text>
        <TouchableOpacity style={[styles.editText, {flexDirection : 'row', alignItems : 'center'}]}
          onPress={() => {category.length > 0 ? setIsOpenTopicsDialog(true) : setIsPurchasePopUpVisible(true); Keyboard.dismiss();}}>
          <Text style={{flex : 1, fontSize: fontSize.px_18, color: selectedTopicIDs != '' ? colors.color_black : colors.color_gray_placeholder}}>
            {selectedTopicIDs != '' ? topicData : STRINGS.SELECT_EXAM_TOPIC_PLACEHOLDER}
          </Text>
          <Image source={imagePath.ic_back_card} style={styles.image_arrow} resizeMode='contain' />
        </TouchableOpacity>
        <CustomButton
          text={STRINGS.CREATE_EXAM_HEADER}
          marginTop={getHeightWidth(true, 20)}
          isLoaderVisible={isRefreshing}
          onPress={() => {
            if (isValidate()) {
              handleCreateExam({userId: userInfo.id, examTitle, noOfQuestion, duration, topics: selectedTopicIDs});
            }
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default CreateExamScreen;