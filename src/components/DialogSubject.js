import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, FlatList, Modal } from 'react-native'
import React, { useState } from 'react'
import { colors, fontSize, fonts } from "../utils/theme";
import { getHeightWidth, getStringMessage } from "../utils/utility";
import imagePath from "../utils/imagePath";
import commonStyle from "../styles/commonStyles"
import { commonString } from "../utils/commonStrings";

const DialogSubject = (isVisible,data,onPressDialogitem,onPressBack,onPressNext) => {

  const [searchQuery, setSearchQuery] = useState('');

  
  // const filteredSubjects = data.filter(subject =>
  //   subject.key.toLowerCase().includes(searchQuery.toLowerCase()),
  // );

  function renderSubjectItem({item, index}) {
    const isSelected = item.isSelected;
    return (
      <View>
        <TouchableOpacity onPress={() => onPressDialogitem(index)}>
          <View style={styles.editText}>
            <View style={styles.row}>
              <Text style={styles.dialog_text}>{item.key}</Text>
              <View style={styles.dialog_alingn_end_image_view}>
                <Image
                  source={
                    isSelected
                      ? imagePath.img_selected_checkbox
                      : imagePath.img_checkbox
                  }
                  style={styles.image_checkbox}
                />
              </View>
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
          <View style={commonStyle.marginHorizontal}>
            <Text style={styles.dialog_header}>
              {getStringMessage('lbl_select_subjects')}
            </Text>
            <View>
              <View
                style={[
                  styles.editText,
                  {
                    marginTop: getHeightWidth(true, 20),
                    marginBottom: getHeightWidth(true, 5),
                  },
                ]}>
                <View style={styles.row}>
                  <Image
                    source={imagePath.ic_search}
                    style={styles.image_search}
                  />
                  <TextInput
                    style={{
                      fontSize: fontSize.px_18,
                      marginLeft: getHeightWidth(false, 12),
                    }}
                    placeholder={getStringMessage('lbl_search')}
                    keyboardType={'default'}
                    placeholderTextColor={colors.color_gray_placeholder}
                    onChangeText={setSearchQuery}
                    value={searchQuery}
                  />
                </View>
              </View>
              <FlatList
                data={data}
                renderItem={({item, index}) =>
                  renderSubjectItem({item, index})
                }
                keyExtractor={(item, index) => index.toString()}
              />
            </View>

            <View style={{marginTop: getHeightWidth(true, 20)}}>
              <View style={styles.subject_dialog_row}>
                <TouchableOpacity
                  onPress={onPressBack}>
                    {/* onPress={() => {
                    closeSubjectDialog();
                    openTopicDialog();
                  }}> */}
                  <View
                    style={[
                      styles.btn_back,
                      {marginRight: getHeightWidth(false, 10)},
                    ]}>
                    <Text style={styles.btn_text}>{getStringMessage('lbl_back')}</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={onPressNext}>
                     {/* onPress={() => {
                    closeTopicsDialog();
                    openSubjectTopicDialog();
                  }}> */}
                  <View
                    style={[
                      styles.btn_back,
                      {
                        marginLeft: getHeightWidth(false, 10),
                        backgroundColor: colors.violate_blue,
                      },
                    ]}>
                    <Text
                      style={[styles.btn_text, {color: colors.color_white}]}>
                      {getStringMessage('lbl_next')}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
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

},
dialog_text:{
  fontFamily: fonts.Regular,
  fontSize: fontSize.px_20,
  color: colors.dark_blue,
  marginLeft: getHeightWidth(false, 13)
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
image_search:{
  height: getHeightWidth(true, 14),
  width: getHeightWidth(false, 14),
  resizeMode: 'contain'
},
subject_dialog_row:{
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: getHeightWidth(true, 33)
},
btn_text:{
  fontFamily: fonts.Regular,
  color: colors.dark_blue,
  fontSize: fontSize.px_22,
  textAlign:'center',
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
dialog_alingn_end_image_view:{
  alignItems: 'flex-end',
  justifyContent: 'flex-end', 
  flex: 1,
  marginRight: getHeightWidth(false, 18),
},
image_checkbox:{
  height: getHeightWidth(true, 20),
  width: getHeightWidth(false, 20),
  resizeMode: 'contain'
},
})

export default DialogSubject