import {GoogleSignin} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import {LoginManager, AccessToken} from 'react-native-fbsdk-next';
import { printLog } from './utility';
import { Alert } from 'react-native';
// import {appleAuth} from '@invertase/react-native-apple-authentication';


export default class SocialLogin {
  static async facebookSignin() {
    const result = await LoginManager.logInWithPermissions(['public_profile','email']);

    if (result.isCancelled) {
      throw 'User cancelled the login process';
    }

    // Once signed in, get the users AccesToken
    const data = await AccessToken.getCurrentAccessToken();
    printLog('Facebook Data-->', data, true);

    if (!data) {
      throw 'Something went wrong obtaining access token';
    }

    // Create a Firebase credential with the AccessToken
    const facebookCredential = auth.FacebookAuthProvider.credential(
      data.accessToken,
    );
    return auth().signInWithCredential(facebookCredential);
  }

  
  static async googleSignIn() {
    //Login with Google

    const {idToken} = await GoogleSignin.signIn();
    // Create a Google credential with the token
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
    return auth().signInWithCredential(googleCredential);
  }

  static googleSigninConfiguration() {
    GoogleSignin.configure({
      scopes: ['email', 'profile'], // what API you want to access on behalf of the user, default is email and profile
      // webClientId: authKey.CLIENT_ID_FOR_SOCIAL_SIGN_IN, // client ID of type WEB for your server (needed to verify user ID and offline access)
     
    });
  }

  static async socialSignout() {
    try {
      await GoogleSignin.revokeAccess();
      await GoogleSignin.signOut();
    
      auth()
        .signOut()
        .then(() => printLog('socialLogout', true));
      return true;
      // setuserInfo([]);
    } catch (error) {
      printLog('gmailLogoutError-->', error, true);
      return false;
    }
  }

  // static async appleSignin(){
  //   try{
  //     const appleAuthRequestResponse = await appleAuth.performRequest({
  //       requestedOperation: appleAuth.Operation.LOGIN,
  //       requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
  //     });

  //     const credentialState = await appleAuth.getCredentialStateForUser(appleAuthRequestResponse.user);

  // // use credentialState response to ensure the user is authenticated
  // if (credentialState === appleAuth.State.AUTHORIZED) {
  //   // user is authenticated
  //   const { identityToken, nonce } = appleAuthRequestResponse;
  //     const appleCredential = auth.AppleAuthProvider.credential(
  //       identityToken,
  //       nonce
  //     );
  //     auth().signInWithCredential(appleCredential)
  //   return appleAuthRequestResponse;
  // }else{

  // }

     
  //   }catch(error){
  //     printLog("apple_singin_error--->",error,true);
  //   }
    
  // }

 
}
