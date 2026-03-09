import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from '../utils/ResponsiveScreen';
import {constants} from './constants';
import { showMessage, hideMessage } from "react-native-flash-message";
import { BackHandler, Platform } from "react-native";
import moment from 'moment';
import { commonString } from './commonStrings';

export function getHeightWidth(isHeight, heightWidthValue) {
  if (isHeight) {
    return hp(heightWidthValue / 8.44);
  } else {
    return wp(heightWidthValue / 3.9);
  }
}

export function printLog(label, value, isStringify) {
  if (constants.isLogVisible) {
    if (isStringify) {
      // console.log(label, JSON.stringify(value));
    } else {
      // console.log(label, value);
    }
  }
}

export function showAlert (isSuccess, message){
  showMessage({
    message: message,
    type: isSuccess ? "success" : "danger",
  });
}

export const getPlatform = () =>{
  if (Platform.OS === 'ios') {
    return 2;
  } else if (Platform.OS === 'android') {
    return 1;
  }
}

export const getLoginType = (text) =>{
  if(text === constants.app){
    return 1;
  }else if(text === constants.facebook){
    return 2;
  }else if(text === constants.google){
    return 3;
  }else if(text === constants.apple){
    return 4;
  }
}

export const checkAppVersionUpdateType = {
  NO_UPDATE_AVAILABLE : 0,
  OPTIONAL_UPDATE : 1,
  MANDATORY_UPDATE : 2,
  UNDER_MAINTENANCE : 3
}

export const appDeviceType = {
  ANDROID : 1,
  IOS : 2
}

export const dateFormat = {
  DATE_TIME_AMPM : 'DD MMM YYYY hh:mm A'
}


export function getStringMessage(msgKey) {
  if (constants.messageListArray.length > 0) {
    let arrData = constants.messageListArray;
    let dicData = arrData.filter(item => {
      return msgKey == item.msgKey;
    });
    if (dicData.length > 0) {
      // console.log("String from server");

      return dicData[0].msgValue.replace(/\\n/g,'\n');;
    }
  } else {
      return "";
  }
}

export const exitApp = () => {
  try {
    const exitAppModule = require('react-native-exit-app');
    const RNExitApp = exitAppModule?.default || exitAppModule;
    if (RNExitApp?.exitApp) {
      RNExitApp.exitApp();
      return;
    }
  } catch (error) {
    // Expo Go does not provide react-native-exit-app.
  }
  BackHandler.exitApp();
};

export function getConvertedDate(stringdate) {
  const providedDate = moment(stringdate);

  // Calculate the relative time difference
  const relativeTime = providedDate.fromNow();
  // printLog('Converted Date : ', relativeTime)
  return relativeTime;
}

export function getDate() {

  let year = new Date().getFullYear();
  let month = new Date().getMonth()+1;
  let day = new Date().getDate();

  let todayDate = `${year}-${month}-${day}`;
  // printLog("Today Date : ", todayDate)

  return todayDate;
}

export function getDescByMonth(numOfMonth) {

  var strDesc = '';

  if(numOfMonth == 1) {
    strDesc = `${numOfMonth}${' '}${getStringMessage('lblMonth')}`;

  } else if (numOfMonth > 1 && numOfMonth < 12) {
    strDesc = `${numOfMonth}${' '}${getStringMessage('lblMonths')}`;

  } else if (numOfMonth == 12) {
    strDesc = `${getStringMessage('lblOne')}${' '}${getStringMessage('lblYear')}`;
  }

  return strDesc;
}

export function getDescByMonthCart(numOfMonth) {

  var strDesc = '';

  if(numOfMonth == 1) {
    strDesc = `${numOfMonth}${' '}${getStringMessage('lblMonth')}`;

  } else if (numOfMonth == 12) {
    strDesc = `${getStringMessage('lblOne')}${' '}${getStringMessage('lblYear')}`;

  } else {
    strDesc = `${numOfMonth}${' '}${getStringMessage('lblMonths')}`;
  }

  return strDesc;
}

export const getPercentage = ({obtainedMarks, totalMarks}) => {
  if (obtainedMarks != null && totalMarks != null && totalMarks !== 0) {
    const percentage = (obtainedMarks / totalMarks) * 100;
    return parseInt(percentage);
  } else {
    return 0;
  }
};

export const getMonthNameFromDate = (dateString) => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const date = new Date(dateString);
  const monthIndex = date.getMonth();
  const monthName = months[monthIndex];
  return monthName;
};

export const getDateTimeWithFormat = (strDate, format) => {
  return moment(strDate).format(format)
}
