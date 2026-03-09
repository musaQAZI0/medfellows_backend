import {
  View,
  Text,
  Modal,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';
import React, {useState, useMemo, useCallback} from 'react';
import commonStyle from '../styles/commonStyles';
import CustomButton from "./CustomButton";
import imagePath from "../utils/imagePath";
import { colors, fontSize, fonts } from "../utils/theme";
import { commonString } from "../utils/commonStrings";
import { getHeightWidth, getStringMessage } from "../utils/utility";

const DialogExamTopic = ({isVisible,data,onClose,onPressDialogitem}) => {

  function renderTopicsItem({item, index}) {
    return (
      <View>
        <TouchableOpacity
          onPress={() => 
            onPressDialogitem(item)
          }>

          <View style={styles.editText}>
            <View style={styles.row}>
              <Image 
                source={{uri:item.cat_image_url}} 
                style={styles.dialog_image} 
                resizeMode='contain'
              />
              <Text style={styles.dialog_text}>{item.levelName}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
  return (
  <Modal transparent animationType="slide" visible={isVisible}>
    <View style={styles.dialog_container}>
      <View style={styles.dialog_card_view}>
        <View style={[commonStyle.marginHorizontal, {flex : 1}]}>
          <Text style={styles.dialog_header}>
            {getStringMessage('lblSelectCategory')}
          </Text>
          <View style={{flex : 1}}> 
            <FlatList
              data={data}
              renderItem={({item, index}) =>
                renderTopicsItem({item, index})
              }
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
          <View style={{marginBottom: getHeightWidth(true, 30)}}>
            <CustomButton
              onPress={() => onClose()}
              text={getStringMessage('lbl_cancel')}
              marginTop={getHeightWidth(true, 15)}
            />
          </View>
        </View>
      </View>
    </View>
  </Modal>
  )
};

const styles = StyleSheet.create({
  dialog_container:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
},
dialog_card_view:{
  borderRadius: getHeightWidth(false, 14),
  backgroundColor: colors.color_white,
  marginHorizontal: getHeightWidth(false, 15),
  marginTop: getHeightWidth(true, 10),
  width: getHeightWidth(false, 360),
  height : '50%'

},
dialog_header:{
  fontFamily: fonts.Regular,
  fontSize: fontSize.px_16,
  color: colors.color_blue_dialog_main_lable,
  textAlign: 'center',
  marginTop: getHeightWidth(true, 20)
},
editText: {
  height: getHeightWidth(true, 50),
  backgroundColor: colors.color_white,
  borderRadius: getHeightWidth(false, 4),
  borderColor: colors.light_white_font_color,
  borderStyle: 'solid',
  borderWidth: 1,
  fontFamily: fonts.Regular,
  marginTop: getHeightWidth(true, 10),
  fontSize: fontSize.px_18,
  paddingHorizontal: getHeightWidth(false, 15),
},
row:{
  flexDirection: 'row',
  flex: 1,                  
  alignItems: 'center',
},
subject_dialog_row:{
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: getHeightWidth(true, 33)
},
btn_back:{
  width: getHeightWidth(false, 150),
  height: getHeightWidth(true, 50),
  backgroundColor: colors.purple_line,
  borderColor: colors.color_purple_google_btn,
  borderWidth: 1,
  alignItems: 'center',
  justifyContent: 'center'
},
btn_text:{
  fontFamily: fonts.Regular,
  color: colors.dark_blue,
  fontSize: fontSize.px_22,
  textAlign:'center',
},
dialog_image:{
  height: getHeightWidth(true, 30),
  width: getHeightWidth(false, 30),
  resizeMode: 'contain',
},
dialog_text:{
  fontFamily: fonts.Regular,
  fontSize: fontSize.px_18,
  color: colors.dark_blue,
  marginLeft: getHeightWidth(false, 13)
}
});

export default DialogExamTopic