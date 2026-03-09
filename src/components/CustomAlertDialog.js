import {
  View,
  Text,
  StyleSheet,
  Image,
  Modal,
  TouchableOpacity,
  Platform,
} from 'react-native';
import React,{useState,useEffect} from 'react';
import {colors, fontSize, fonts} from '../utils/theme';
import {getHeightWidth, printLog} from '../utils/utility';
import commonStyle from '../styles/commonStyles';
import imagePath from '../utils/imagePath';
import { heightPercentageToDP } from "../utils/ResponsiveScreen";

const CustomAlertDialog = ({
  isVisible, onClose, message, header, onPress, firstBtnText, secondBtnText, isShowSecondBtn = true, 
  isShowDontAskAgainOpt = false, dontAskAgainChecked = false, onClickDontAskAgainOpt
}) => {

  const [isChecked,setIsChecked] = useState(false)

  useEffect(()=>{
    printLog("DATA ::::: ", dontAskAgainChecked)
    setIsChecked(dontAskAgainChecked)
  },[dontAskAgainChecked])

  return (
    <Modal transparent animationType="slide" visible={isVisible}>
      <View style={styles.dialog_container}>
        <View style={styles.card_view}>
          <View style = {{alignItems : 'center'}}>
            <View style = {{position: 'absolute', top: -heightPercentageToDP(7), zIndex: 1}}>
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

            <Text style={styles.text_message}>{message}</Text>

            {/* CheckBox */}
            {
              isShowDontAskAgainOpt ? 
              <TouchableOpacity 
                style = {{
                  alignItems : 'center', 
                  justifyContent : 'center', 
                  flexDirection : 'row', 
                  marginTop : heightPercentageToDP(2),
                }}
                onPress={() => {
                  // printLog("dontAskAgainChecked", !dontAskAgainChecked)
                  onClickDontAskAgainOpt(!isChecked)
                  setIsChecked(!isChecked)
                }}
              >
                <Image
                  source={isChecked ? imagePath.ic_checked : imagePath.ic_uncheck}
                  style={{height : heightPercentageToDP(2.5), width : heightPercentageToDP(2.5), tintColor : colors.dark_blue}}
                  resizeMode='contain'
                />
                <Text style = {{
                  fontFamily: fonts.Regular,
                  color : colors.dark_blue, 
                  fontSize : fontSize.px_14,
                  paddingLeft : heightPercentageToDP(1),
                }}>Don't ask me again.</Text>
              </TouchableOpacity>
              :
              null
            }

            {
              isShowSecondBtn ? 
              <View style={styles.row}>
                <TouchableOpacity style={styles.btn_view} onPress={() => onPress()}>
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
              :
              <View style={[styles.rowSingleBtn, {alignItems : 'center'}]}>
                <TouchableOpacity style={styles.btn_view} onPress={() => onPress()}>
                  <View
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 1,
                    }}>
                    <Text style={styles.text_btn}>{firstBtnText}</Text>
                  </View>
                </TouchableOpacity>
                </View>
            }
            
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
    marginTop: getHeightWidth(true, 30),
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
  rowSingleBtn : {
    // flexDirection: 'row',
    marginTop: getHeightWidth(true, 20),
    justifyContent: 'center',
  },
});

export default CustomAlertDialog;
