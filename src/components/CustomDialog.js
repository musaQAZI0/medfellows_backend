import React from "react";
import { StyleSheet, Text, Modal, View, TouchableOpacity } from "react-native";
import { getHeightWidth } from "../utils/utility";
import { colors, fontWeight } from "../utils/theme";
import { fontSize } from "../utils/theme";
import { fonts } from "../utils/theme";
import CustomButton from "./CustomButton";

const CustomDialog = ({isVisible, mainLableText, firstButtonText, secondButtonText, onFirstButtonClick, onSecondButtonClick}) =>{
  return(
    <Modal transparent animationType="slide" visible = {isVisible}>
      <View style = {styles.modalContainer}>
      <View style = {styles.cardView}>
        <View style = {styles.dialogView}>
          <Text style = {styles.mainLable}>{mainLableText}</Text>
          <View style = {styles.horizontalLine}></View>
          <CustomButton
            text={firstButtonText}
            onPress={onFirstButtonClick}
            marginTop={getHeightWidth(true, 20)}
          />
          <TouchableOpacity>
            <Text style = {styles.secondBtnLable} onPress={onSecondButtonClick}>{secondButtonText}</Text>
          </TouchableOpacity>

        </View>
      </View>
      </View>
    </Modal>
  )
};

const styles = StyleSheet.create({
  cardView:{
    borderRadius: getHeightWidth(false,14),
    backgroundColor: colors.color_white,
    marginHorizontal: getHeightWidth(false,15),
    // marginTop: getHeightWidth(true,25),
    // height: getHeightWidth(true, 260)
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  mainLable:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    fontWeight : fontWeight.weight_500,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
  },
  dialogView:{
    margin: getHeightWidth(false, 20),
    // marginHorizontal: getHeightWidth(false, 20),
    // marginVertical: getHeightWidth(false, 20)
  },
  horizontalLine:{
    backgroundColor: colors.purple_line,
    height: 1,
    // width: getHeightWidth(false, 320),
    marginTop: getHeightWidth(true, 20)
  },
  secondBtnLable:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
    marginTop: getHeightWidth(true, 20)
  }
  
});

export default CustomDialog;