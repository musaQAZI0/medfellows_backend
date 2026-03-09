import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { printLog } from './utility';

// Centralize Google Sign-In client IDs so login + logout behave consistently.
export const GOOGLE_WEB_CLIENT_ID =
  '114971683850-irdmk4a87884lth46clbsnpe3a9tqvq5.apps.googleusercontent.com';
export const GOOGLE_IOS_CLIENT_ID =
  '114971683850-53asb7c900da57sqc6p7hqe7u33js0ch.apps.googleusercontent.com';

let _isConfigured = false;

export function ensureGoogleSigninConfigured() {
  if (_isConfigured) return;
  try {
    GoogleSignin.configure({
      webClientId: GOOGLE_WEB_CLIENT_ID,
      iosClientId: GOOGLE_IOS_CLIENT_ID,
      scopes: ['email', 'profile'],
    });
    _isConfigured = true;
  } catch (e) {
    // Never crash the app for a misconfigured Google Sign-In.
    printLog('GoogleSignin configure error', e?.message ?? e, false);
  }
}

