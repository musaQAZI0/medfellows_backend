import {
    View,
    Text,
    StyleSheet,
    Image,
    Modal,
    TouchableOpacity,
    Platform,
  } from 'react-native';
  import React, { useEffect, useState } from 'react';
  import {colors, fontSize, fonts} from '../utils/theme';
  import {getHeightWidth, printLog} from '../utils/utility';
  import commonStyle from '../styles/commonStyles';
  import imagePath from '../utils/imagePath';
  import { heightPercentageToDP } from "../utils/ResponsiveScreen";
import CustomTextInput from './CustomTextInput';
  
  const CustomForgotPwdAlertDialog = ({isVisible, onClose, placeHolderText, header, onPress, firstBtnText, secondBtnText}) => {

    const [forgotPwdEmail, setForgotPwdEmail] = useState('');

    useEffect(() => {
      setForgotPwdEmail('');
    },[isVisible])

    return (
      <Modal transparent animationType="slide" visible={isVisible}>
        <View style={styles.dialog_container}>
          {/* <View style = {{position: 'absolute', top: heightPercentageToDP(30.5), zIndex: 1}}>
            <Image
              style={styles.image_logo}
              source={imagePath.img_logo}
              resizeMode="contain"></Image>
          </View> */}


          <View style={styles.card_view}>
            <View style = {{alignItems : 'center'}}>
              <View style = {{position: 'absolute', top: Platform.OS == 'ios' ? -heightPercentageToDP(7) : -heightPercentageToDP(5), zIndex: 1}}>
                <Image
                  style={styles.image_logo}
                  source={imagePath.img_logo}
                  resizeMode="contain"></Image>
              </View>
            </View>
            <View
              style={[
                commonStyle.marginHorizontal,
                {marginVertical: getHeightWidth(true, 20)},
              ]}>
              <Text style={styles.text_header}>{header}</Text>
  
              {/* <Text style={styles.text_message}>{message}</Text> */}

              <CustomTextInput
                placeHolder={placeHolderText}
                value={forgotPwdEmail}
                setValue={setForgotPwdEmail}
              />

              <View style={styles.row}>
                <TouchableOpacity style={styles.btn_view} onPress={() => onPress(forgotPwdEmail)}>
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 1,
                    }}>
                    <Text style={styles.text_btn}>{firstBtnText}</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.btn_view}
                  onPress={() => onClose()}>
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 1,
                    }}>
                    <Text style={styles.text_btn}>{secondBtnText}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    );
  };
  
  const styles = StyleSheet.create({
    dialog_container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    card_view: {
      width: getHeightWidth(false, 360),
      // height: getHeightWidth(true, 330),
      borderRadius: getHeightWidth(false, 14),
      backgroundColor: colors.color_white,
    },
    text_header: {
      fontFamily: fonts.Regular,
      color: colors.dark_blue,
      fontSize: fontSize.px_20,
      textAlign: 'center',
      marginTop: getHeightWidth(true, 50),
    },
    text_message: {
      fontFamily: fonts.Regular,
      color: colors.dark_blue,
      fontSize: fontSize.px_16,
      marginTop: getHeightWidth(true, 20),
      textAlign: 'center',
    },
    image_logo: {
      height: getHeightWidth(true, 85),
      width: getHeightWidth(true, 85),
      borderRadius: getHeightWidth(true, 85) / 2,
      borderColor: colors.color_white,
      borderWidth: getHeightWidth(false, 6),
      backgroundColor: colors.dark_blue,
      marginTop : Platform.OS == 'ios' ?  getHeightWidth(true,18) : 0
    },
  
    btn_view: {
      height: getHeightWidth(true, 50),
      width: getHeightWidth(false, 150),
      borderRadius: getHeightWidth(false, 14),
      backgroundColor: colors.dark_blue,
    },
    text_btn: {
      fontFamily: fonts.Regular,
      color: colors.color_white,
      fontSize: fontSize.px_18,
      textAlign: 'center',
    },
    row: {
      flexDirection: 'row',
      marginTop: getHeightWidth(true, 20),
      justifyContent: 'space-between',
    },
  });
  
  export default CustomForgotPwdAlertDialog;
  