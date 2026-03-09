import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  Modal,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {dateFormat, getDateTimeWithFormat, getHeightWidth, getMonthNameFromDate, getStringMessage, printLog} from '../../utils/utility';
import {colors, fontSize, fonts} from '../../utils/theme';
import commonStyle from '../../styles/commonStyles';
import Header from '../../components/Header';
import {commonString} from '../../utils/commonStrings';
import styles from '../../styles/membershipStyle';
import imagePath from '../../utils/imagePath';
import CustomButton from '../../components/CustomButton';
import DialogMembership from "../../components/DialogMembership";
import * as session from '../../utils/session'
import { apiPaths } from '../../api/apiPath';
import authRequest from '../../api/authRequest';
import Loader from '../../components/Loader';
import { currencySign, STACK } from '../../utils/constants';

var userData = {};

const MembershipScreen = ({navigation}) => {
  const [showDialog, setShowDialog] = useState(false);
  const [selectedItemIndex, setSelectedItemIndex] = useState(null);
  const [memberShips, setMemberShips] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
      printLog('userInfoo--->', response, true);
      userData = response;
      getMemberships(response.id);
    });
  }, []);

  const getMemberships = (userId) => {
    setIsRefreshing(true);
    const postBody = {
      userId: userId,
    };
    printLog('GetMembershipApiRequest--->', postBody, true);
    authRequest(apiPaths.GET_MEMBERSHIP, postBody, true, false).then(response => {
      if (response.status == 1) {
        printLog('GetMembershipApiResponse--->', response.result, true);
        printLog('Membership Response length', response.result.length, false);

        var date = ""
        const membershipRes = response.result.map(item => {
            if (date == "") {
                date = getMonthNameFromDate(item.created_at)
                return {...item, showSection : true}
            } else {

                if (date != getMonthNameFromDate(item.created_at)) {
                    date = getMonthNameFromDate(item.created_at)
                    return {...item, showSection : true}
                } else {
                    return {...item, showSection : false}
                }
            }
        })

        setMemberShips(membershipRes);
        // printLog('meArray Data : ', response.result, true);
        // printLog('EXAM ARray', examArray.length, false);
        setIsRefreshing(false);
      } else {
        setIsRefreshing(false);
      }
    }).catch(e => {
      printLog('', e.message, false);
      setIsRefreshing(false);
      setIsDataAvailable(false);
    })
  };

  const handleItemClick = index => {
    setSelectedItemIndex(index);
    setShowDialog(true);
  };
  const closeDialog = () => {
    setShowDialog(false);
  };

  const preparePurchasePlan = (item) => {
    printLog('Purchase Item : ', item, true)

    var arrCartItems = [];

    let objCartItem = {}
    objCartItem.category_id = parseInt(item.category_id)
    objCartItem.subject_id = parseInt(item.subject_id)
    objCartItem.plan_id = item.plan_id
    objCartItem.plan_month = parseInt(item.plan_month)
    objCartItem.plan_amount = item.plan_amount

    arrCartItems.push(objCartItem);

    purchaseAPICall(arrCartItems)
  }

  const purchaseAPICall = (arrCartItems) => {

    // setIsRefreshing(true);
    const postBody = {
      customer_id : userData != null ? userData.id : 0,
      total_amount : arrCartItems[0].plan_amount,
      purchase_list : arrCartItems
    };
    console.log('PurchaseApiRequest--->', postBody, true);
    authRequest(apiPaths.PURCHASE_PLAN, postBody, true, false).then(
      response => {
        // setIsRefreshing(false);

        if (response.result.length > 0) {
          if (response.status === 1) {
            printLog('PurchaseApiResponse--->', response, true);
            navigation.navigate(STACK.PAYMENT_WEBVIEW, {webviewURL : response.result})

          } else {
            showAlert(false, response.message);
          }
        } else {
          printLog('PurchaseAPIMessage--->', response.message, false);
          printLog('PurchaseApiResponse--->', response, true);
        }
        // setIsRefreshing(false);
      },
    ).catch(e => {
      printLog('', e, false);
      // setIsRefreshing(false);
    });
  }

  // const DialogMembership = ({item, isVisible}) => {
  //   if (!item || typeof item !== 'object') {
  //     return null;
  //   }
  //   return (
  //     <Modal transparent animationType="slide" visible={isVisible}>
  //       <View style={styles.dialog_container}>
  //         <View style={styles.dialog_card}>
  //           <View style={{alignItems: 'center', justifyContent: 'center'}}>
  //             <Image
  //               source={imagePath.img_dialog}
  //               style={styles.image_dialog_opener}
  //             />
  //           </View>

  //           <View style={commonStyle.marginHorizontal}>
  //             <Text style={styles.text_membership_status_dialog}>
  //               {item.status}
  //             </Text>
  //             <View style={styles.row_date_time}>
  //               <Text style={styles.text_subscription_duration}>
  //                 Monthly Subscription
  //               </Text>
  //               <Text style={styles.text_membership_amount}>{item.amount}</Text>
  //             </View>
  //             <Text style={[styles.text_subscripion_category,{marginTop: 0}]}>
  //               Category - Biochemistry Subject - Molecular Physiology
  //             </Text>
  //           </View>

  //           <View style={styles.horizontal_divider} />

  //           <View style={commonStyle.marginHorizontal}>
  //             <Text style={styles.text_transaction_info}>{getStringMessage('lbl_transaction_info')}</Text>
  //             <View
  //               style={[
  //                 styles.row_date_time,
  //                 {marginTop: getHeightWidth(true, 10)},
  //               ]}>
  //               <Text style={styles.text_transaction_details}>
  //                 {getStringMessage('lbl_transaction_id')}
  //               </Text>
  //               <Text style={styles.text_transaction_details}>
  //                 {item.transaction_id}
  //               </Text>
  //             </View>

  //             <View
  //               style={[
  //                 styles.row_date_time,
  //                 {marginTop: getHeightWidth(true, 8)},
  //               ]}>
  //               <Text style={styles.text_transaction_details}>
  //                 {getStringMessage('lbl_name')}
  //               </Text>
  //               <Text style={styles.text_transaction_details}>John Henry</Text>
  //             </View>

  //             <View
  //               style={[
  //                 styles.row_date_time,
  //                 {marginTop: getHeightWidth(true, 8)},
  //               ]}>
  //               <Text style={styles.text_transaction_details}>{getStringMessage('lbl_card_number')}</Text>
  //               <Text style={styles.text_transaction_details}>
  //                 5145 2587 6521 6655
  //               </Text>
  //             </View>
  //           </View>
  //           <View style={styles.horizontal_divider} />
  //           <View style={commonStyle.marginHorizontal}>
  //             <CustomButton
  //               text={getStringMessage('lbl_purchase_again')}
  //               marginTop={getHeightWidth(true, 20)}
  //               marginBottom={getHeightWidth(true, 23)}
  //               onPress={() => closeDialog()}
  //             />
  //           </View>
  //         </View>
  //       </View>
  //     </Modal>
  //   );
  // };

  function renderMembershipItem({item, index}) {

    // var isPlanActive = false
    // var startDate = new Date(item.createdDate).getMilliseconds()
    // var endDate = new Date(item.expiryDate).getMilliseconds()
    // if (startDate < endDate) {
    //   isPlanActive = true
    // }

    return (

      <View>
        {
          item.showSection ?
          <View style={{alignItems: 'center', justifyContent: 'center', flex : 1}}>
            <View style={styles.section_card_view}>
              <Text style={styles.text_section}>{getMonthNameFromDate(item.created_at)}</Text>
            </View>
          </View>
          :
          null
        }

        <TouchableOpacity
          style={styles.card_view}
          onPress={() => handleItemClick(index)}
        >

          <View style={styles.row}>
            <Text style={styles.text_transaction_id}>
              {getStringMessage('lbl_transaction_id')}{' : '}
            </Text>
            <Text style={styles.text_transaction_id}>
              {item.transaction_id}
            </Text>
          </View>

          <View style={styles.row_date_time}>
            <Text style={styles.text_date_time}>{getDateTimeWithFormat(item.created_at, dateFormat.DATE_TIME_AMPM)}</Text>
            <View style={styles.row_amount}>
              <Text style={styles.text_membership_amount}>
                {`${currencySign.PLN}${item.plan_amount}`}
              </Text>
              <Image
                style={styles.image_back}
                source={imagePath.ic_back_card}
              />
            </View>
          </View>

          <Text style={styles.text_membership_status}>
            {item.status == '0' ? getStringMessage('lblPending') : item.status == '1' ? getStringMessage('lblActive')  : getStringMessage('lblExpired')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <SafeAreaView
      style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>
      <View style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>

        <View style={commonStyle.overlay}>
          <Loader isVisible={isRefreshing} />
        </View>

        <Header
          heading={getStringMessage('lbl_membership')}
          isShowBackButton={true}
          onBack={() => navigation.goBack()}
        />

        {
          memberShips.length > 0 ?
          <FlatList
            style = {styles.main_container}
            data={memberShips}
            renderItem={({item, index}) =>
              renderMembershipItem({item, index})
            }
            keyExtractor={(item, index) => index.toString()}
          />
          :
          <View style={commonStyle.empty_view}>
            <Text style={commonStyle.text_empty_view}>
              {getStringMessage('lbl_no_data_available')}
            </Text>
          </View>
        }

      </View>

      {/* <DialogMembership
        isVisible={showDialog}
        item={memberShips[selectedItemIndex]}
      /> */}
      <DialogMembership
        isVisible={showDialog}
        item={memberShips[selectedItemIndex]}
        onClose = {()=>closeDialog()}
        onTapPurchaseAgain={(item) => {
          closeDialog()
          preparePurchasePlan(item)
        }}
      />
    </SafeAreaView>
  );
};

export default MembershipScreen;
