import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import {Platform} from 'react-native';
import { printLog } from '../utils/utility';

const showNotification = (title, message, data) => {

  printLog("Notif Data ==> :", data, true)

  if (Platform.OS == 'android') {
    PushNotification.createChannel({
      channelId: 'specialid', // (required)
      channelName: 'Special messasge', // (required)
      channelDescription: 'Notification for special message', // (optional) default: undefined.
      importance: 4, // (optional) default: 4. Int value of the Android notification importance
      vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
    });
    PushNotification.localNotification({
      title: title,
      message: message,
      channelId: 'specialid',
      userInfo : data
    });
  } else {
    PushNotificationIOS.presentLocalNotification({
      alertTitle: title,
      alertBody: message,
      userInfo: data
    });
  }
};

// const handleCancel = () =>{
//     PushNotification.cancelAllLocalNotifications();
// }

export {showNotification};
