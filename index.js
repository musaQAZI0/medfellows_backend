/**
 * @format
 */

import {AppRegistry, Platform, Text, TextInput} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import messaging from '@react-native-firebase/messaging'
import firebase from '@react-native-firebase/app'
import {LogBox} from 'react-native';
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import PushNotification from "react-native-push-notification";
import { printLog } from './src/utils/utility';
console.disableYellowBox = true;

LogBox.ignoreLogs(['Warning: ...']); //Hide warnings

LogBox.ignoreAllLogs();

// const firebaseConfig = {
//   apiKey: "AIzaSyBLaissMvp3kXO3ummrSMxD4Upgo_PwwyQ",
//   projectId: "medfellows",
//   appId: "1:114971683850:android:7d972a4d43ae40a3d003f3",
//   authDomain: "XXXX",
//   databaseURL: "XXXX",
//   storageBucket: "medfellows.appspot.com",
//   messagingSenderId: "114971683850",
//   measurementId: "XXXX"
// };

// if (!firebase.apps.length) {
//   firebase.initializeApp(firebaseConfig);
// }

PushNotification.configure({
  // (optional) Called when Token is generated (iOS and Android)
  onRegister: function (token) {
    console.log("TOKEN:", token);
  },

  // (required) Called when a remote is received or opened, or local notification is opened
  onNotification: function (notification) {
    console.log("NOTIFICATION:", notification);

    // process the notification

    // (required) Called when a remote is received or opened, or local notification is opened
    if (Platform.OS == 'ios') {
      notification.finish(PushNotificationIOS.FetchResult.NoData);
    } 
    
  },

  // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
  onAction: function (notification) {
    console.log("ACTION:", notification.action);
    console.log("NOTIFICATION:", notification);

    // process the action
  },

  // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
  onRegistrationError: function(err) {
    console.error(err.message, err);
  },

  // IOS ONLY (optional): default: all - Permissions to register.
  permissions: {
    alert: true,
    badge: true,
    sound: true,
  },

  // Should the initial notification be popped automatically
  // default: true
  popInitialNotification: true,

  /**
   * (optional) default: true
   * - Specified if permissions (ios) and token (android and ios) will requested or not,
   * - if not, you must call PushNotificationsHandler.requestPermissions() later
   * - if you are not using remote notification or do not have Firebase installed, use this:
   *     requestPermissions: Platform.OS === 'ios'
   */
  requestPermissions: true,
});

if (Platform.OS == 'ios') {
  PushNotificationIOS.getApplicationIconBadgeNumber((num) => {
    console.log("Badge Data : ", num, true)
    PushNotification.setApplicationIconBadgeNumber(num)
  })
}

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
});

Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

AppRegistry.registerComponent(appName, () => App);
