import { View, Text, SafeAreaView, ScrollView, FlatList, TouchableOpacity, Alert, Platform } from 'react-native';
import React, { useEffect, useState } from 'react';
import { getDescByMonth, getHeightWidth, getStringMessage, printLog, showAlert } from '../../utils/utility';
import commonStyle from '../../styles/commonStyles';
import imagePath from '../../utils/imagePath';
import { commonString } from '../../utils/commonStrings';
import Header from '../../components/Header';
import styles from "../../styles/paymentPlanStyle";
import { colors, fontSize } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";
import { apiPaths } from '../../api/apiPath';
import authGetRequest from '../../api/authGetRequest';
import * as session from '../../utils/session';
import Loader from '../../components/Loader';
import { currencySign, STACK } from '../../utils/constants';
import { heightPercentageToDP } from '../../utils/ResponsiveScreen';


const PaymentPlanScreen = ({ navigation, route }) => {

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isDataAvailable, setIsDataAvailable] = useState(true);

  useEffect(() => {
    printLog("Params : ", route.params);
    getUserLoginData()
  }, [])

  const getUserLoginData = () => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, data) => {
      if (data) {
        printLog('USERDATA', data, true);
        getPlanList(route.params.subjectID, data.id)
      }
    });
  };

  const getPlanList = (subjectId, userID) => {
    // if (refreshing) {
    //   return;
    // }

    setIsRefreshing(true);
    const planURL = `${apiPaths.BASEURL}${apiPaths.GET_PLAN_LIST}${subjectId}?customerId=${userID}`;
    console.log('PlanApiRequest--->', planURL);

    authGetRequest(planURL, true, false).then(
      response => {
        if (response.result.length > 0) {
          if (response.status === 1) {
            printLog('PlanApiResponse--->', response, true);

            var arrPlans = response.result;
            arrPlans.map(item => {
              item.isSelected = false;
            })


            setPaymentPlans(arrPlans);
            setIsDataAvailable(true);
          } else {
            showAlert(false, response.message);
            setIsRefreshing(false);
          }
        } else {
          printLog('PlanAPIMessage--->', response.message, false);
          printLog('PlanApiResponse--->', response, true);
          setIsDataAvailable(false);
        }
        setIsRefreshing(false);
      },
    ).catch(e => {
      printLog('', e, false);
      setIsRefreshing(false);
    })

  };

  const handleClick = (index) => {

    setPaymentPlans((prevPlans) => {
      const updatedPlans = prevPlans.map((plan, i) => ({
        ...plan,
        isSelected: i === index ? !plan.isSelected : false
      }));
      return updatedPlans;
    })

  }

  const [paymentPlans, setPaymentPlans] = useState([]);
  // [
  //   {id: '1', key: 'Monthly Plan',planValue: '15',isSelected: false},
  //   {id: '2', key: '3 Month Plans', planValue: '45',isSelected: false},
  //   {id: '3', key: '6 Month Plans', planValue: '90', isSelected: false},
  //   {id: '4', key: 'Yearly Plans', planValue: '150', isSelected: false},
  // ]

  const validateData = () => {

    var selected = false
    var selectedItem = null;

    if (!selected) {
      paymentPlans.map(item => {
        if (item.isSelected == true) {
          selected = true;
          selectedItem = item;
        }
      })
    }

    if (!selected) {
      Alert.alert(getStringMessage('lbl_select_plan'))

    } else {
      selected = false
      printLog("Selected Item :", selectedItem, true)
      storeDataInCart(selectedItem);

    }
  }

  const storeDataInCart = (selectedItem) => {

    var foundItem = false;
    var indexToRemove = -1;

    session.getPrefData(session.SESSION_NAME.CART_ITEMS, (resType, response) => {
      if (response != null) {

        arrCartItems = JSON.parse(response);

        if (arrCartItems.length > 0) {

          arrCartItems.map((item, index) => {

            // check subjectID and categoryID
            if (item.subject_id == selectedItem.subject_id && item.subjects.category.levelId == selectedItem.subjects.category.levelId) {
              foundItem = true
              indexToRemove = index;
            }
          })
        }

        if (foundItem) {

          //check is category id is matching or not else nothing
          // if Matching then Remove item and add current item
          if (indexToRemove != -1) {
            arrCartItems.splice(indexToRemove, 1);

            // Store current Item in Preference
            arrCartItems.push(selectedItem)

            session.setPrefData(session.SESSION_NAME.CART_ITEMS, JSON.stringify(arrCartItems), (resType, response) => {
              printLog("Preference Response Cart 1 :", response, true);
              navigation.navigate(STACK.CART);
            })
          }

        } else {

          // Store New Item in Preference
          arrCartItems.push(selectedItem)
          session.setPrefData(session.SESSION_NAME.CART_ITEMS, JSON.stringify(arrCartItems), (resType, response) => {
            printLog("Preference Response Cart 2 :", response, true);
            navigation.navigate(STACK.CART);
          })
        }

      } else {

        var arrCartItems = [];
        arrCartItems.push(selectedItem)

        session.setPrefData(session.SESSION_NAME.CART_ITEMS, JSON.stringify(arrCartItems), (resType, response) => {
          printLog("Preference Response Cart 3 :", response, true);
          navigation.navigate(STACK.CART);
        })
      }


    })
  }

  function renderPaymentItem({item,index}){
    const isSelected = item.isSelected;
    
    return(
      <TouchableOpacity 
        style = {isSelected ? [styles.card_view, {backgroundColor: colors.dark_blue}] : styles.card_view}
        onPress={() => handleClick(index)}
      >
        <View style = {[styles.column, {flex : 1}]}>
          <View style = {{flex : 0.5, justifyContent : 'flex-end', marginTop : getHeightWidth(true, 12),}}>
          <Text style = {[styles.item_text_plan_duration, {
              color: isSelected ? colors.color_white : colors.dark_blue, 
              textAlignVertical : 'bottom',
              textAlign : 'center',
            }]}>
              {/* {item.packageName.charAt(0).toUpperCase() + item.packageName.slice(1)} */}
              {item.packageName}
            </Text>
            <Text style = {[styles.item_text_plan_duration, {
              color: isSelected ? colors.color_white : colors.dark_blue, 
              fontSize: fontSize.px_14,
              textAlignVertical : 'bottom',
              textAlign : 'center',
              marginTop : getHeightWidth(true, 2)
            }]}>
              {/* {item.packageName.charAt(0).toUpperCase() + item.packageName.slice(1)} */}
              {`${getDescByMonth(item.packagePeriodInMonth)}${' '}${getStringMessage('lblPlan')}`}
            </Text>
            <Text style={[styles.item_text_plan_duration, {
              color: isSelected ? colors.color_white : colors.dark_blue,
              fontSize: fontSize.px_12,
              textAlignVertical: 'bottom',
              textAlign: 'center',
              marginTop: getHeightWidth(true, 3),
              marginHorizontal : getHeightWidth(false, 2),
            }]}
            >
              {/* {item.packageName.charAt(0).toUpperCase() + item.packageName.slice(1)} */}
              {item.packageDescription}
            </Text>
          </View>
          <View style = {[{flex : 0.5, justifyContent : 'center', marginVertical : getHeightWidth(true, 10),}]}>
            <Text style = {[styles.item_text_dollar, {color: isSelected ? colors.color_white : colors.dark_blue}]}>
            <Text style = {[{
                color: isSelected ? colors.color_white : colors.dark_blue,
                fontSize: fontSize.px_30,
              }]}>{item.packagePrice}</Text>
              {currencySign.PLN}
            
            </Text>
            
          </View>
        </View>
      </TouchableOpacity>
    )
  }
  return (
    <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>
      <View style={{ flex: 1, }}>

        <View style={commonStyle.overlay}>
          <Loader isVisible={isRefreshing} />
        </View>

        <Header
          heading={getStringMessage('lblPaymentPlans')}
          isShowBackButton={true}
          onBack={() => navigation.goBack()}
        />

        {
          isDataAvailable ?
            <View style={[commonStyle.marginHorizontal, { flex: 1 }]}>

              <FlatList
                data={paymentPlans}
                renderItem={({ item, index }) => renderPaymentItem({ item, index })}
                keyExtractor={(item, index) => index.toString()}
                // numColumns={2}
                horizontal={false}
              />

              <View style={[styles.button_view, { marginBottom: Platform.OS == 'android' ? heightPercentageToDP(1) : 0 }]}>
                <CustomButton
                  text={getStringMessage('lblAddToCart')}
                  onPress={() => validateData()}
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

export default PaymentPlanScreen;
