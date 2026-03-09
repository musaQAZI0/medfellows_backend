import {
  View,
  Text,
  FlatList,
  ScrollView,
  SafeAreaView,
  Image,
  Touchable,
  TouchableOpacity,
  Modal,
  ImageBackground,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import imagePath from '../../utils/imagePath';
import { commonString } from '../../utils/commonStrings';
import { colors, fontWeight } from '../../utils/theme';
import styles from "../../styles/homeStyle"
import CustomDialog from '../../components/CustomDialog';
import commonStyle from "../../styles/commonStyles"
import Loader from '../../components/Loader';
import Header from '../../components/Header';
import { getHeightWidth, getStringMessage, printLog } from '../../utils/utility';
import * as session from '../../utils/session';
import { apiPaths } from '../../api/apiPath';
import authRequest from '../../api/authRequest';
import CustomButton from '../../components/CustomButton';
import { STACK } from '../../utils/constants';

var userData = {}

const TrainingScreen = ({ navigation }) => {

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [categories, setCategories] = useState([]);
  const [leaveExamData, setLeaveExamData] = useState(null)

  const [isAPICallEnd, setAPICallEnd] = useState(false)

  //Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {

    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, data) => {
      if (data) {
        printLog('USERDATA', data, true);
        userData = data
        getCategories();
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
      console.log('TrainingDashboardApiRequest--->', postBody);

      authRequest(apiPaths.TRAINING_CATEGORY, postBody, true, false)
        .then(response => {
          printLog('TrainingDashboardApiResponse--->', response.result, true);

          setIsRefreshing(false)
          setAPICallEnd(true)

          const newData = response.result?.data

          if (newData?.length > 0) {
            setCategories([...categories, ...newData]);
            setCurrentPage(currentPage + 1);
          } else {
            setHasMore(false)
          }

        }).catch((error) => {
          printLog('categoryDashboardApiError--->', error, true);
          setAPICallEnd(true)
          setIsRefreshing(false);
        })
    }
  };

  // function renderCategoryItem({item, index}) {
  //   const hasHyphen = item.key.includes('-');
  //   const [firstPart, secondPart] = item.key.split('-');
  //   return (
  //     <View>
  //       <View style={styles.card_view}>
  //         <TouchableOpacity onPress={() => navigation.navigate('TrainingSubjects')}>
  //           <View style={styles.item_image_view}>
  //             <Image
  //               source={item.image}
  //               style={styles.item_image}
  //               resizeMode="contain"
  //             />
  //           </View>
  //           <View style={styles.item_image_view}>
  //             {hasHyphen ? (
  //               <Text style={styles.item_text}>
  //                 {firstPart}- {'\n'} {secondPart}
  //               </Text>
  //             ) : (
  //               <Text style={styles.item_text}>{item.key}</Text>
  //             )}
  //           </View>
  //         </TouchableOpacity>
  //       </View>

  //       {item.isLock && (
  //         <View style={styles.lock_view}>
  //           <TouchableOpacity onPress={openPopUpDialog}
  //             style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
  //             <Image
  //               source={imagePath.ic_lock}
  //               style={styles.image_lock}></Image>
  //           </TouchableOpacity>
  //         </View>
  //       )}
  //     </View>
  //   );
  // }

  function renderCategoryItem({ item, index }) {
    printLog("ITEM :::: ", item, true)
    return (
      <TouchableOpacity
        style={styles.card_view}
        onPress={() =>
          navigation.navigate(STACK.TRAINING_SUBJECTS, { catId: item.levelId })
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

    );
  }

  return (
    // <View style={[commonStyle.container,{backgroundColor: colors.light_purple}]}>
    // <ScrollView>

    //     <SafeAreaView>

    //       <CustomDialog
    //         isVisible={isPurchasePopUpVisible}
    //         mainLableText={commonString.dialog_lable}
    //         firstButtonText={commonString.txt_purchase}
    //         secondButtonText={commonString.txt_cancel}
    //         onSecondButtonClick={closePopUpDialog}
    //         onFirstButtonClick={() => handlePurchase()}
    //       />
    //       <View>
    //         <Text style={styles.cat_label}>{commonString.category}</Text>
    //       </View>
    //       <View style={styles.item_view}>
    //         <FlatList
    //           data={categories}
    //           renderItem={({item, index}) => renderCategoryItem({item, index})}
    //           keyExtractor={(item, index) => index.toString()}
    //           numColumns={3}
    //           horizontal={false}
    //         />
    //       </View>
    //     </SafeAreaView>
    // </ScrollView>
    // </View>

    <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>

      <View style={commonStyle.overlay}>
        <Loader isVisible={isRefreshing} />
      </View>

      <Header
        heading={getStringMessage('lbl_header_categories')}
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
        categories.length > 0 ?
          <FlatList
            style={styles.item_view}
            data={categories}
            renderItem={({ item, index }) =>
              renderCategoryItem({ item, index })
            }
            keyExtractor={(item, index) => index.toString()}
            numColumns={3}
            horizontal={false}
            onEndReachedThreshold={0.1}
            onEndReached={() => getCategories()}
          />
          :
          (
            categories.length == 0 && isAPICallEnd ?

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

export default TrainingScreen