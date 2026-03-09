import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';
import {constants} from '../utils/constants';
import { printLog } from '../utils/utility';
import { showNotification } from './GenerateLocalNotification';

export default class NotificationHandler {
  
  static registerNotifications(){
    // this.notificationPermission()
    this.handleNotification()
  }

  static handleNotification() {
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state:',
        remoteMessage.notification,
      );
      printLog('backgroundNotification', remoteMessage, true);
      // if(remoteMessage.data.notificationType != "1"){
      // DeviceEventEmitter.emit(constant.notificationPayloadBackground, remoteMessage);
      // }
    });

    messaging().onMessage(notification => {
      printLog('foregroundNotification----->', notification, true);

      // var notifData = notification
      // notifData.data.isForeground = true

      // printLog("NotifData ::::=> ", notifData, true)

      showNotification(
        notification.notification.title,
        notification.notification.body,
        notification
      );
    });

     // Request permission for receiving notifications (iOS only)
     messaging().requestPermission().then(permission => {
      if (permission) {
        console.log('Permission granted!');
      } else {
        console.log('Permission denied');
      }
    });

    // Background message handler (Android only)
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log("Message handle in Background!", remoteMessage);
    })

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          printLog('Notification caused app to open from quit state:', remoteMessage, true);
          // DeviceEventEmitter.emit(constant.notificationPayload, remoteMessage);
        }

        // setLoading(false);
      });
  }

  static async getFCMToken() {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      try {
        const fcmToken = await messaging().getToken();
        if (fcmToken) {
          printLog('FCMToken------->', fcmToken);
          constants.firebaseToken = fcmToken;
        }
      } catch (error) {
        console.log(error);
      }
    } else {
    }
  }  
}
