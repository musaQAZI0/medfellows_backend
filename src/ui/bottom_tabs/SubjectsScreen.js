import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import imagePath from '../../utils/imagePath';
import { colors } from '../../utils/theme';
import CustomDialog from '../../components/CustomDialog';
import { getHeightWidth, printLog, showAlert } from '../../utils/utility';
import Header from '../../components/Header';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import commonStyle from '../../styles/commonStyles';
import styles from '../../styles/subjectsStyle';
import * as session from '../../utils/session';
import Loader from '../../components/Loader';
import { STACK } from '../../utils/constants';
// Import STRINGS
import { STRINGS } from '../../utils/strings';

var userData = {}

const SubjectsScreen = ({ navigation, route }) => {
  const [isPurchasePopUpVisible, setIsPurchasePopUpVisible] = useState(false);
  const [subject, setSubject] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [subjID, setSubjID] = useState(0);
  const [leaveExamData, setLeaveExamData] = useState(null)
  const [isEndAPICall, setEndAPICall] = useState(false)
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    getUserLoginData();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      session.getPrefData(session.SESSION_NAME.DASHBOARD_QUIZ_DATA, (resType, response) => {
        if (response != undefined) {
          setLeaveExamData(JSON.parse(response))
        }
      })
    });
    return unsubscribe
  }, [])

  const getUserLoginData = () => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, data) => {
      if (data) {
        userData = data
        getSubjects();
      }
    });
  };

  const getSubjects = () => {
    if (!isRefreshing && hasMore) {
      setIsRefreshing(true);
      const postBody = {
        userId: userData.id,
        perPage: 10,
        currentPage: currentPage,
        categoryId: route.params.catId,
      };

      authRequest(apiPaths.DASHBOARD_SUBJECTS, postBody, true, false)
      .then(response => {
        setIsRefreshing(false);
        setEndAPICall(true)
        const newData = response.result
        if (newData?.length > 0) {
          setSubject([...subject, ...newData]);
          setCurrentPage(currentPage + 1);
        } else {
          setHasMore(false)
        }
      }).catch(e => {
        setEndAPICall(true)
        setIsRefreshing(false);
      })
    }
  };

  function renderSubjectItem({ item }) {
    return (
      <View style = {{backgroundColor: colors.light_purple}}>
        <TouchableOpacity
          style={styles.card_view}
          onPress={() => navigation.navigate(STACK.HOME_TOPICS, { subItem: item })}>
          <View style={[styles.item_image_view, {flex : 6}]}>
            {item.subImage ?
                <Image source={{ uri: item.subImage }} style={styles.item_image} resizeMode="contain" />
                :
                <View style={styles.item_image} />
            }
          </View>
          <Text style={[styles.item_text, { flex : 4 }]}>{item.subjectName}</Text>
        </TouchableOpacity>

        {item.isSubscribed == '0' && (
            <View style={styles.lock_view}>
              <TouchableOpacity
                onPress={() => navigation.navigate(STACK.PAYMENT_PLAN, { subjectID: item.id })}
                style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
                <Image source={imagePath.ic_lock} style={styles.image_lock} />
              </TouchableOpacity>
            </View>
          )
        }
      </View>
    );
  }

  return (
    <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>
      <View style={commonStyle.overlay}>
        <Loader isVisible={isRefreshing} />
      </View>

      <Header
        heading={STRINGS.SUBJECTS_HEADER} //
        isShowBackButton={true}
        onBack={() => navigation.goBack()}
      />

      <CustomDialog
        isVisible={isPurchasePopUpVisible}
        mainLableText={STRINGS.SUBJECT_PURCHASE_DESC} //
        firstButtonText={STRINGS.PURCHASE} //
        secondButtonText={STRINGS.CANCEL} //
        onSecondButtonClick={() => setIsPurchasePopUpVisible(false)}
        onFirstButtonClick={() => {
          setIsPurchasePopUpVisible(false);
          navigation.navigate(STACK.PAYMENT_PLAN, { subjectID: subjID })
        }}
      />

      {leaveExamData != null && (
          <View style={[commonStyle.marginHorizontal, styles.resumeViewStyle]}>
            <Text style={[styles.resumeDescTextStyle, { flex: 8 }]}>
                {STRINGS.RESUME_QUIZ_MSG.replace('##', `${leaveExamData.topicName}`)}
            </Text>
            <TouchableOpacity
              style={[styles.resumeBtnViewStyle, { flex: 2 }]}
              onPress={() => {
                navigation.navigate(STACK.QUIZ, {
                  topicId: leaveExamData.topicId,
                  topicName: leaveExamData.topicName,
                  subItem: null,
                  currentIndex: leaveExamData.currentIndex,
                  questions: leaveExamData.questions
                })
              }}
            >
              <Text style={styles.resumeBtnTextStyle}>{STRINGS.RESUME_BTN}</Text>
            </TouchableOpacity>
          </View>
      )}

      {subject.length > 0 ? (
          <FlatList
            style={styles.item_view}
            data={subject}
            renderItem={({ item, index }) => renderSubjectItem({ item, index })}
            keyExtractor={(item, index) => index.toString()}
            numColumns={2}
            onEndReached={() => getSubjects()}
          />
        ) : (
          subject.length == 0 && isEndAPICall && (
            <View style={commonStyle.empty_view}>
              <Text style={commonStyle.text_empty_view}>{STRINGS.NO_DATA_AVAILABLE}</Text>
            </View>
          )
      )}
    </SafeAreaView>
  );
};

export default SubjectsScreen;