import {
  View,
  Text,
  FlatList,
  ScrollView,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ImageBackground,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import imagePath from '../../utils/imagePath';
import { commonString } from '../../utils/commonStrings';
import { colors } from '../../utils/theme';
import * as session from '../../utils/session';
import styles from '../../styles/homeStyle';
import CustomDialog from '../../components/CustomDialog';
import { getDate, getHeightWidth, getStringMessage, printLog } from '../../utils/utility';
import commonStyle from '../../styles/commonStyles';
import { apiPaths } from '../../api/apiPath';
import Loader from '../../components/Loader';
import DialogBannerPopup from '../../components/DialogBannerPopup';
import Header from '../../components/Header';
import CirclularProgressbar from '../../components/CirclularProgressbar';
import { heightPercentageToDP } from '../../utils/ResponsiveScreen';
import { STACK, constants } from '../../utils/constants';
import authRequest from '../../api/authRequest';

var userData = {}

const HomeScreen = ({ navigation, route }) => {
  const [isDialogVisible, setIsDialogVisible] = useState(false);
  const [isPurchasePopUpVisible, setIsPurchasePopUpVisible] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [categories, setCategories] = useState([]);
  const [banners, setBanners] = useState([]);

  const [catID, setCatID] = useState(0);
  const [leaveExamData, setLeaveExamData] = useState(null)
  const [isEndAPICall, setEndAPICall] = useState(false)

  //Pagination 
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {

    printLog("Routes_HomeScreen : ", route.params)

    getUserLoginData();
    setTimeout(() => {
      getBanners();
    }, 200);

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

      printLog("Messages Data : ", constants.messageListArray, true)
    });

    return unsubscribe
  }, [])

  const onClickPopup = () => {
    setIsDialogVisible(false)
    setIsPurchasePopUpVisible(false);
    setTimeout(() => {
      navigation.navigate(STACK.WEBVIEW);
    }, 500);
  };

  const handlePurchase = () => {
    setIsDialogVisible(false);
    setIsPurchasePopUpVisible(false);
    navigation.navigate(STACK.HOME_SUBJECTS, { catId: catID })
  };

  const getUserLoginData = () => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, data) => {
      if (data) {
        printLog('USERDATA', data, true);
        userData = data
        getCategories();
      }
    });
  };

  const handleShowBanner = () => {

    let lastStoredDate = ""
    session.getPrefData(session.SESSION_NAME.SHOW_BANNER, (resType, response) => {
      if (response != undefined && response != null && response != "") {

        lastStoredDate = response
        let currentDate = getDate();

        if (lastStoredDate == currentDate) {
          setIsDialogVisible(false)
        } else {
          printLog("CurrentDate---->", currentDate)
          printLog("lastStoredDate--->", lastStoredDate)
          session.setPrefData(session.SESSION_NAME.SHOW_BANNER, currentDate, (resType, response) => {
            setIsDialogVisible(true)
          })
        }

      } else {
        session.setPrefData(session.SESSION_NAME.SHOW_BANNER, getDate(), (resType, response) => {
          setIsDialogVisible(true)
        })
      }
    })

  }

  const getBanners = () => {

    authRequest(apiPaths.BANNER_LIST, null, true, false).then(response => {
      if (response.status === 1) {
        printLog('bannerApiResponse--->', response.result, true);
        setBanners(response.result);
        session.setPrefData(
          session.SESSION_NAME.BANNER_DETAILS,
          response.result,
          (resType, response) => {
            printLog('BannerListAsyncStorage--->', response, true);
            handleShowBanner();
            setIsRefreshing(false);
          },
        );
      } else {
        printLog("bannerApiResponse---> :", response.message, false)
        setIsDialogVisible(false);
        setIsRefreshing(false);
      }
    }).catch(e => {
      console.log(e.message);
    })
  };

  const getCategories = () => {
    if (isRefreshing) {
      return;
    }

    if (!isRefreshing && hasMore) {
      setIsRefreshing(true);

      const postBody = {
        userId: userData.id,
        perPage: 10,
        currentPage: currentPage,
      };
      console.log('categoryDashboardApiRequest--->', postBody);

      authRequest(apiPaths.DASHBOARD_CATEGORY, postBody, true, false)
        .then(response => {
          printLog('categoryDashboardApiResponse--->', response.result, true);

          setEndAPICall(true)
          setIsRefreshing(false);

          const newData = response.result?.data

          if (newData?.length > 0) {
            setCategories([...categories, ...newData]);
            setCurrentPage(currentPage + 1);
          } else {
            setHasMore(false)
          }

        }).catch(e => {
          setEndAPICall(true)
          printLog('categoryDashboardApiError--->', e, false);
          setIsRefreshing(false);
        })
    }
  };

  function renderCategoryItem({ item, index }) {
    return (
      <View>
        <TouchableOpacity
          style={styles.card_view}
          onPress={() =>
            navigation.navigate(STACK.HOME_SUBJECTS, { catId: item.levelId })
          }>
          <View style={[styles.item_image_view, { flex: 6, }]}>
            {
              item.catImage ?
                <Image
                  source={{ uri: item.catImage }}
                  style={styles.item_image}
                  resizeMode="contain"
                />
                :
                <View style={styles.item_image} resizeMode="contain" />
            }
          </View>

          <Text style={[styles.item_text, { flex: 4, }]}>{item.levelName}</Text>
        </TouchableOpacity>

        {/* {
          item.isSubscribed === '0' && (
            <View style={[styles.lock_view, {backgroundColor: colors.light_blue_cover,}]}>
              <TouchableOpacity
                onPress={() => {
                  setCatID(item.levelId);
                  setIsPurchasePopUpVisible(true)
                  // navigation.navigate('Subjects', {catId: item.levelId})
                }}
                style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
                <Image
                  source={imagePath.ic_lock}
                  style={styles.image_lock}
                  resizeMode='contain'
                >
                </Image>
              </TouchableOpacity>
            </View>
          )
        } */}
      </View>
    );
  }

  return (
    <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>
      <View style={commonStyle.overlay}>
        <Loader isVisible={isRefreshing} />
      </View>

      <Header
        heading={getStringMessage('lbl_header_categories')}
      />

      <DialogBannerPopup
        banners={banners}
        onPress={onClickPopup}
        isVisible={isDialogVisible}
        onClose={() => setIsDialogVisible(false)}
      />

      <CustomDialog
        isVisible={isPurchasePopUpVisible}
        mainLableText={getStringMessage('lblUnlockCategory')}
        firstButtonText={getStringMessage('lblPurchase')}
        secondButtonText={getStringMessage('lbl_cancel')}
        onSecondButtonClick={() => setIsPurchasePopUpVisible(false)}
        onFirstButtonClick={() => handlePurchase()}
      />

      {
        leaveExamData != null ?
          <View style={[commonStyle.marginHorizontal, styles.resumeViewStyle]}>
            <Text style={[styles.resumeDescTextStyle, { flex: 8 }]}>{getStringMessage('lblResumeTopicQuiz').replace('##', `${leaveExamData.topicName}`)}</Text>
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
              <Text style={styles.resumeBtnTextStyle}>{getStringMessage('lblResume')}</Text>
            </TouchableOpacity>
          </View>
          :
          null
      }

      {
        categories?.length > 0 ?
          <FlatList
            style={styles.item_view}
            data={categories}
            renderItem={({ item, index }) =>
              renderCategoryItem({ item, index })
            }
            keyExtractor={(item, index) => index.toString()}
            numColumns={3}
            horizontal={false}
            onEndReachedThreshold={0.5}
            onEndReached={() => getCategories()}
          />
          :
          (
            categories.length == 0 && isEndAPICall ?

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
};

export default HomeScreen;
