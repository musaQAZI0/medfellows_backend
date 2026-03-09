import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Image,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {colors, fontSize, fontWeight, fonts} from '../../utils/theme';
import imagePath from '../../utils/imagePath';
import commonStyle from '../../styles/commonStyles';
import styles from '../../styles/cartStyle';
import {getDescByMonth, getDescByMonthCart, getHeightWidth, getStringMessage, printLog, showAlert} from '../../utils/utility';
import Header from '../../components/Header';
import CustomButton from '../../components/CustomButton';
import {commonString} from '../../utils/commonStrings';
import * as session from '../../utils/session';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import Loader from '../../components/Loader';
import CustomAlertDialog from '../../components/CustomAlertDialog';
import { currencySign, STACK } from '../../utils/constants';

var userData = null

const CartScreen = ({navigation}) => {

  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0.0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isRemovePopUpVisible, setIsRemovePopUpVisible] = useState(false);
  const [removeItemIndex, setRemoveItemIndex] = useState(-1);

  useEffect(() => {

    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, data) => {
      if (data) {
        printLog('USERDATA', data, true);
        userData = data
        // getCategories({userId: data.id, perPage: 12, currentPage: currentPage});
      }
    });

    session.getPrefData(session.SESSION_NAME.CART_ITEMS, (resType, response) => {
      if (response != null) {
        printLog("Cart Data : ", response);
        setCartItems(JSON.parse(response));
        handleTotalAmountOfCart(response)
      }
    })

  },[])

  const submitData = () => {
    var arrCartItems = [];
    cartItems.map(item => {
      let objCartItem = {}
      objCartItem.category_id = parseInt(item.subjects.categoryId)
      objCartItem.subject_id = parseInt(item.subject_id)
      objCartItem.plan_id = item.packageId
      objCartItem.plan_month = parseInt(item.packagePeriodInMonth)
      objCartItem.plan_amount = item.packagePrice

      arrCartItems.push(objCartItem);
    })

    purchaseAPICall(arrCartItems)
  }

  const purchaseAPICall = (arrCartItems) => {

    setIsRefreshing(true);
    const postBody = {
      customer_id : userData != null ? userData.id : 0,
      total_amount : totalAmount,
      purchase_list : arrCartItems
    };
    console.log('PurchaseApiRequest--->', postBody, true);
    authRequest(apiPaths.PURCHASE_PLAN, postBody, true, false).then(
      response => {
        setIsRefreshing(false);
        printLog('PurchaseApiResponse--->', response, true);

        // if (response.result.length > 0) {
          if (response.status === 1) {
            navigation.navigate(STACK.PAYMENT_WEBVIEW, {webviewURL : response.result})

          } else {
            // showAlert(false, getStringMessage("lbl_user_not_found"));
            showAlert(false, response.message);
          }
        // } else {
        //   printLog('PurchaseAPIMessage--->', response.message, false);
        //   printLog('PurchaseApiResponse--->', response, true);
        // }
      },
    ).catch(e => {
      printLog('', e, false);
      setIsRefreshing(false);
    });
  }

  const handleTotalAmountOfCart = (arrData) => {

    var arrCartItems = JSON.parse(arrData);
    var totalAmt = 0;

    if (arrCartItems.length > 0) {
      arrCartItems.map(item => {
        totalAmt += parseFloat(item.packagePrice)
      })
    }

    setTotalAmount(totalAmt.toFixed(2))
  }

  const handleRemoveItem = () => {
    var arrCartItems = cartItems;

    arrCartItems.splice(removeItemIndex, 1)
    session.setPrefData(session.SESSION_NAME.CART_ITEMS, JSON.stringify(arrCartItems), (resType, response) => {
      setCartItems(JSON.parse(response));
      handleTotalAmountOfCart(response)
    })

  }

  function renderCartItem({item, index}) {

    var subjectDesc = `${item.subjects.category.levelName}${' - '}${item.subjects.subjectName}`

    return (
      <View key = {index} style={styles.card_view}>
        <Text style={styles.text_subscription_duration}>
          {item.packageName}
        </Text>
        <Text style={[styles.text_subscription_category, {marginTop: getHeightWidth(true, 5), fontWeight : fontWeight.weight_500,}]}>
          {`${getStringMessage('lblValidity')} : ${getDescByMonthCart(item.packagePeriodInMonth)}`}
        </Text>
        <Text style={[styles.text_subscription_category, {marginTop: getHeightWidth(true, 2)}]}>{subjectDesc}</Text>

        <View style={[styles.row, {marginTop : getHeightWidth(true, 6)}]}>
          <Text style={styles.text_subscription_amount}>{`${currencySign.PLN}${item.packagePrice}`}</Text>
          <TouchableOpacity 
            style={[styles.row, {}]}
            onPress={() => {
              setRemoveItemIndex(index);
              setIsRemovePopUpVisible(true);
            }}>
            <Image 
              source={imagePath.ic_delete} 
              style={styles.image_delete} 
              resizeMode='cover'
            />
            <Text style={[styles.text_subscription_category, {fontWeight : fontWeight.weight_500}]}>{getStringMessage('lblRemove')}</Text>
          </TouchableOpacity>
        </View>

      </View>
    );
  }

  return (
    <SafeAreaView style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>
      <View style = {commonStyle.container}>

        <View style={commonStyle.overlay}>
          <Loader isVisible={isRefreshing} />
        </View>
        
        <Header 
          heading={getStringMessage('lblCart')} 
          isShowBackButton={true}
          onBack={() => navigation.goBack()}
        />

        <CustomAlertDialog
          header={getStringMessage('lbl_medfellows')}
          message={getStringMessage('lblRemoveItem')}
          isVisible={isRemovePopUpVisible}
          onPress={() => {
            setRemoveItemIndex(-1);
            setIsRemovePopUpVisible(false);
            handleRemoveItem();
          }}
          onClose={() => setIsRemovePopUpVisible(false)}
          firstBtnText={getStringMessage('lbl_ok')}
          secondBtnText={getStringMessage('lbl_cancel')}
        />
        
        {
          cartItems.length > 0 ?
          <View style = {{flex : 1}}>
            <FlatList
              style = {[commonStyle.marginHorizontal, {flex : 1, }]}
              data={cartItems}
              renderItem={({item, index}) => renderCartItem({item, index})}
              keyExtractor={(item, index) => index.toString()}
            />
            <View style = {styles.bottom_card}>
              <View style = {styles.row}>
                <Text style = {styles.text_cart_total}>{getStringMessage('lblTotal')}</Text>
                <Text style = {styles.text_total_amount}>{`${currencySign.PLN}${totalAmount}`}</Text>
              </View>
              <CustomButton 
                text={getStringMessage('lblPurchase')} 
                marginTop={getHeightWidth(true, 18)} 
                onPress={() => 
                  submitData()
                  // navigation.navigate('PaymentWebview')
                }
              />
            </View>
          </View>

          :
          <View style={commonStyle.empty_view}>
            <Text style={commonStyle.text_empty_view}>
              {getStringMessage('lbl_no_data_available')}
            </Text>
          </View>
        }

        
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;
