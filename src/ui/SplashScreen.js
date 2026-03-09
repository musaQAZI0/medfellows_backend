//import {View, Text, Image, Platform, Alert, Linking, BackHandler} from 'react-native';
//import React, {useContext, useEffect, useRef, useState} from 'react';
//import commonStyle from '../styles/commonStyles';
//import styles from '../styles/splashstyle';
//import {apiPaths} from '../api/apiPath';
//import authRequest from '../api/authRequest';
//import {appDeviceType, checkAppVersionUpdateType, deviceType, exitApp, getStringMessage, showAlert} from '../utils/utility';
//import {printLog} from '../utils/utility';
//import { STACK, constants } from "../utils/constants";
//import * as session from '../utils/session';
//import NotificationHandler from '../notification/NotificationHandler';
//import DeviceInfo, { getBrand, getModel } from 'react-native-device-info';
//import CustomAlertDialog from '../components/CustomAlertDialog';
//import AppContext from '../utils/AppContext';
//
//const SplashScreen = ({navigation}) => {
//
//  const [isAlertLeaveDialogVisible, setAlertLeaveDialogVisible] = useState(false);
//  const [checkAppResponse, setCheckAppResponse] = useState({});
//
//  const {setIsSubscribeCheck} = useContext(AppContext);
//  const userDataRef=useRef(0);
//
//  useEffect(() => {
//
//    NotificationHandler.getFCMToken();
//    NotificationHandler.handleNotification();
//
//    session.getPrefData(session.SESSION_NAME.USER_INFO, (restype, response) => {
//      if (response) {
//        printLog("User Info : ", response, true);
//        userDataRef.current=response.id;
//      }
//    })
//
//    // getMessages();
//
//    setTimeout(() => {
//      initialAPICall();
//    }, 100);
//
//  }, [])
//
//  // useEffect(() => {
//  //   (async () => {
//
//  //     await getMessages();
//  //     await checkVersion();
//
//  //   })();
//  // },[])
//
//  // useEffect(() => {
//  //   (async () => {
//  //     try {
//  //       // await async "fetchBooks()" function
//  //       await getMessages();
//  //       // setBooks(books);
//  //     } catch (err) {
//  //       console.log('Error occured when fetching books');
//  //     }
//  //   })();
//  // }, []);
//
//  const initialAPICall = async () => {
//    await getMessages();
//    await checkVersion();
//  }
//
//  const checkUserLogin =  () => {
//    printLog("USERID : ", userDataRef.current)
//    if (userDataRef.current == 0) {
//      printLog("1111 : ")
//      navigation.reset({
//        index: 0,
//        routes: [{ name: STACK.ONBOARDING }]
//      })
//    } else {
//      printLog("2222 : ")
//      navigation.reset({
//        index: 0,
//        routes: [{ name: STACK.BOTTOM_TAB }]
//      })
//    }
//
//  };
//
//  // const checkUserLogin =  () => {
//  //   session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, data) => {
//  //     if(data){
//
//  //       navigation.reset({
//  //         index: 0,
//  //         routes: [{ name: STACK.BOTTOM_TAB }]
//  //       })
//
//  //     }else{
//  //       navigation.reset({
//  //         index: 0,
//  //         routes: [{ name: STACK.AUTH_STACK }]
//  //       })
//  //     }
//  //   });
//  // };
//
//
//
//  const getMessages = async () => {
//    const postBody = {
//      lang_id: 1,
//    };
//    printLog('GetMessageApiRequest--->', postBody, false);
//    await authRequest(apiPaths.GET_MESSAGES, postBody, true, false)
//      .then(response => {
//        printLog('GetMessageApiResponse--->', response, true);
//        constants.messageListArray = response.result;
//        // checkUserLogin();
//
//      }).catch(e => {
//        printLog('', e.message, false);
//      })
//  };
//
//  const checkVersion = async () => {
//    const version = DeviceInfo.getVersion();
//    const DeviceDetails = `${DeviceInfo.getModel()}, ${DeviceInfo.getBrand()}`;
//
//    const postBody = {
//      version: version,
//      deviceType: Platform.OS == 'android' ? appDeviceType.ANDROID : appDeviceType.IOS,
//      deviceToken : constants.firebaseToken,
//      deviceDetails: DeviceDetails,
//    };
//
//    printLog("CheckAppVersion Request : ", postBody, true);
//    await authRequest(apiPaths.CHECK_VERSION, postBody, true, false).then(
//      response => {
//        printLog('CheckVersionApi Response---->', response.result, true);
//        checkAppVersion(response.result);
//        setCheckAppResponse(response.result);
//        // constants.isShowMembership = response?.result.issubscription == 0 ? false : true
//        setIsSubscribeCheck(response?.result.issubscription == 0 ? false : true)
//
//      },
//    ).catch(e => {
//
//    });
//  };
//
//  const showUpdateDialogue = () => {
//    return (
//      <CustomAlertDialog
//        header={getStringMessage('lbl_medfellows')}
//        message={checkAppResponse.isUpdateAvailable == checkAppVersionUpdateType.UNDER_MAINTENANCE ? checkAppResponse.maintenanceMsg : checkAppResponse.updateMessage}
//        isVisible={isAlertLeaveDialogVisible}
//        onPress={() => {
//          setAlertLeaveDialogVisible(false)
//          if (checkAppResponse.isUpdateAvailable == checkAppVersionUpdateType.OPTIONAL_UPDATE || checkAppResponse.isUpdateAvailable == checkAppVersionUpdateType.MANDATORY_UPDATE) { // Optional Update // Mandatory Update
//            gotoURL(checkAppResponse.Url);
//
//          } else if (checkAppResponse.isUpdateAvailable == checkAppVersionUpdateType.UNDER_MAINTENANCE) { // Under Maintenance
//            exitApp();
//          }
//        }}
//        onClose={() => {
//          setAlertLeaveDialogVisible(false)
//          if (checkAppResponse.isUpdateAvailable == checkAppVersionUpdateType.OPTIONAL_UPDATE ) { // Optional Update
//            setTimeout(() => {
//              checkUserLogin();
//            }, 200);
//
//          }
//        }}
//        firstBtnText={
//          checkAppResponse.isUpdateAvailable == checkAppVersionUpdateType.OPTIONAL_UPDATE || checkAppResponse.isUpdateAvailable == checkAppVersionUpdateType.MANDATORY_UPDATE
//        ?
//          getStringMessage('lbl_update')
//        :
//          getStringMessage('lbl_ok')
//        }
//        isShowSecondBtn={checkAppResponse.isUpdateAvailable == checkAppVersionUpdateType.OPTIONAL_UPDATE ? true : false}
//        secondBtnText = {getStringMessage('lbl_cancel')}
//      />
//    );
//  }
//
//  const gotoURL = (url) => {
//    printLog("Open url: ", url);
//    setTimeout(() => {
//        exitApp();
//    }, 500);
//    Linking.openURL(url);
//  };
//
//  const checkAppVersion = (response) => {
//
//    switch (response.isUpdateAvailable) {
//      case checkAppVersionUpdateType.NO_UPDATE_AVAILABLE :  // 0 // No Update Available
//        checkUserLogin();
//        break;
//      case checkAppVersionUpdateType.OPTIONAL_UPDATE: // 1 // No Mandatory Update Available
//        setAlertLeaveDialogVisible(true)
//        break;
//      case checkAppVersionUpdateType.MANDATORY_UPDATE : // 2 // Mandatory Available
//        setAlertLeaveDialogVisible(true)
//        break;
//      case checkAppVersionUpdateType.UNDER_MAINTENANCE : // 3 // Under Maintainance
//        setAlertLeaveDialogVisible(true)
//        break;
//      default:
//        break;
//    }
//  }
//
//
//  return (
//    <View style={styles.container}>
//        {showUpdateDialogue()}
//        <Image resizeMode = 'contain' source={require("../assets/images/img_logo.png")} style={styles.splash_img} />
//    </View>
//  );
//};
//
//export default SplashScreen;
