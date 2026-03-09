import {
  View,
  Text,
  Image,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import commonStyle from '../../styles/commonStyles';
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomButton';
import {getStringMessage, printLog} from '../../utils/utility';
import {colors, fontSize, fonts} from '../../utils/theme';
import Loader from '../../components/Loader';
import {getHeightWidth} from '../../utils/utility';
import imagePath from '../../utils/imagePath';
import styles from '../../styles/signinStyle';
import authRequest from '../../api/authRequest';
import {apiPaths} from '../../api/apiPath';
import {showAlert} from '../../utils/utility';
import * as session from '../../utils/session';

const ChangePasswordScreen = ({navigation}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      session.getPrefData(
        session.SESSION_NAME.USER_INFO,
        (resType, response) => {
          printLog('userInfoo--->', response, true);
          setUserInfo(response);
        },
      );
    });

    return unsubscribe;
  }, []);

  const isValidate = async () => {
    try {
      if (oldPassword.trim().length == 0) {
        showAlert(false, 'Please enter old password');
        return false;
      }
      if (newPassword.trim().length == 0) {
        showAlert(false, 'Please enter new password');
        return false;
      }
      if (newPassword.trim().length < 6) {
        showAlert(false, 'New password must be atleast six characters long');
        return false;
      }
      if (oldPassword == newPassword) {
        showAlert(false, 'Oldpassword and Newpassword is same');
        return false;
      }
      return true;
    } catch (e) {
      printLog('', e.message, false);
    }
  };
  const handleChangePassword = async ({userId, oldPassword, newPassword}) => {
    const isValid = await isValidate();
    setIsRefreshing(true);

    if (isValid) {
      const postBody = {
        userId: userId,
        oldpassword: oldPassword,
        newpassword: newPassword,
      };
      printLog('ChangePasswordApiRequest--->', postBody, true);
      authRequest(apiPaths.CHANGE_PASSWORD, postBody, true, false).then(
        response => {
          if (response.status == 1) {
            setIsRefreshing(false);
            showAlert(true, response.message);
            navigation.goBack();
          }else{
            setIsRefreshing(false);
            showAlert(false, response.message);
          }
          printLog('ChangePasswordApiResponse--->', response.result, true);
        },
      ).catch(e => {
        printLog('', e.message, false);
        setIsRefreshing(false);
      })
    } else {
      console.log(isValid);
      setIsRefreshing(false);
    }
  };

  return (
    <View style={[commonStyle.container, {backgroundColor: colors.dark_blue}]}>
      <View style={commonStyle.overlay}>
        <Loader isVisible={isRefreshing} />
      </View>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Image
          source={imagePath.ic_back_arrow_white}
          style={styles.image_back}
        />
      </TouchableOpacity>
      <ScrollView>
        <SafeAreaView style={commonStyle.container}>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: getHeightWidth(true, 102),
            }}>
            <Image
              source={imagePath.img_logo}
              resizeMode="contain"
              style={styles.logo_style}
            />
          </View>

          <View
            style={[styles.card_view, {marginTop: getHeightWidth(true, 60)}]}>
            <View style={styles.card_inner_view}>
              <CustomTextInput
                label={getStringMessage('lbl_old_password')}
                placeHolder={getStringMessage('lbl_enter_old_password')}
                isSecureTextEntry={true}
                value={oldPassword}
                setValue={setOldPassword}
              />
              <CustomTextInput
                isSecureTextEntry={true}
                label={getStringMessage('lbl_new_password')}
                placeHolder={getStringMessage('lbl_enter_new_password')}
                value={newPassword}
                setValue={setNewPassword}
                marginTop={getHeightWidth(true, 15)}
              />
              {/* <CustomTextInput
                isSecureTextEntry={true}
                label={getStringMessage('lbl_confirm_new_password')}
                placeHolder={getStringMessage('lbl_enter_confirm_password')}
                // value={password}
                // setValue={setPassword}
                marginTop={getHeightWidth(true, 15)}
              /> */}

              <CustomButton
                onPress={() =>
                  handleChangePassword({
                    userId: userInfo,
                    oldPassword: oldPassword,
                    newPassword: newPassword,
                  })
                }
                text={getStringMessage('lbl_submit')}
                marginTop={getHeightWidth(true, 20)}
              />
            </View>
          </View>
        </SafeAreaView>
      </ScrollView>
    </View>
  );
};

export default ChangePasswordScreen;
