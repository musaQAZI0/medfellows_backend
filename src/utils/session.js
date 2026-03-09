import AsyncStorage from '@react-native-async-storage/async-storage';
import { printLog } from './utility';



export const RESPONSE_TYPE = {SUCCESS: 1, ERROR: 0, EXCEPTION: -1};

export const SESSION_NAME = {
  USER_INFO : 'userInfo',
  CHECK_VERSION_RESPONSE : 'checkVersionResponse',
  BANNER_DETAILS: 'bannerDetails',
  SHOW_BANNER : 'showBanner',
  CART_ITEMS : 'cartItems',
  CREATE_EXAM_QUIZ_DATA : 'createExamQuizData',
  DASHBOARD_QUIZ_DATA  : 'dashboardQuizData',
  DONT_SHOW_AGAIN : 'dontShowAgainValue',
  IMAGE_INTRO : 'imageIntro'
};

export const getPrefData = (sessionName, cb) => {
  try {
    AsyncStorage.getItem(sessionName, (error, value) => {
      if (error) {
        cb(RESPONSE_TYPE.ERROR, error);
      } else {
        cb(RESPONSE_TYPE.SUCCESS, JSON.parse(value));
      }
    });
  } catch (exception) {
    cb(RESPONSE_TYPE.EXCEPTION, e);
  }
};

export const setPrefData = (sessionName, sessionData, cb) => {
  try {
    AsyncStorage.setItem(sessionName, JSON.stringify(sessionData), error => {
     
      if (error) {
     
        cb(RESPONSE_TYPE.ERROR, error);
      } else {
        cb(RESPONSE_TYPE.SUCCESS, sessionData);
      }
    });
  } catch (e) {
    cb(RESPONSE_TYPE.EXCEPTION, e);
  }
};




export const removeData = async key => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (exception) {
    return false;
  }
};


export async function removeAllData(){
  try{
    await AsyncStorage.clear();
    return true;
  }catch(exception){
    return false
  }
}
