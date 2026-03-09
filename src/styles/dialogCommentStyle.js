import { getHeightWidth } from "../utils/utility";
import { colors, fontSize, fontWeight, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  dialog_container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    // backgroundColor: 'red',
    // zIndex : 1
  },
  delete_dialog_container: {
    backgroundColor: colors.light_purple,
    // height: getHeightWidth(true, 70),
    width: getHeightWidth(false, 160),
    borderRadius: getHeightWidth(false, 10),
  },
  dialog_card: {
    flex: 0.8,
    backgroundColor: colors.color_white,
    // height: getHeightWidth(true, 320),
    width: '100%',
    borderTopLeftRadius: getHeightWidth(false, 14),
    borderTopRightRadius: getHeightWidth(false, 14),
  },
  dialog_delete_card: {
    backgroundColor: colors.light_purple,
    height: getHeightWidth(true, 160),
    width: getHeightWidth(false, 160),
    borderRadius: getHeightWidth(false, 14),
  },
  reply_card: {
    borderLeftColor: colors.gray_divider,
    borderLeftWidth: 1,
    marginTop: getHeightWidth(true, 20),
    marginHorizontal: getHeightWidth(false, 20),
  },
  image_dialog_opener: {
    width: getHeightWidth(false, 90),
    height: getHeightWidth(true, 22),
    resizeMode: 'contain',
    marginTop: getHeightWidth(true, 9),
  },
  horizontal_divider: {
    height: 1,
    backgroundColor: colors.light_white_font_color,
    marginTop: getHeightWidth(true, 30),
  },
  dialog_bottom_view: {
    // height: getHeightWidth(true, 105),
    // marginBottom : getHeightWidth(true, 20),
    // paddingVertical : getHeightWidth(true, 15),
    backgroundColor: colors.color_gray_dialog_bottom,
    position: 'absolute',
    bottom: getHeightWidth(true, 0),
    width: '100%',
    borderTopColor: colors.light_white_font_color,
    borderTopWidth: 1,
  },
  row_dialog: {
    paddingVertical : getHeightWidth(true, 10),
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    justifyContent: 'space-between',
  },
  send_comment_btn_view: {
    height: getHeightWidth(true, 44),
    width: getHeightWidth(false, 44),
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_parrot_green_borders,
    marginRight: getHeightWidth(false, 20),
  },
  image_up_arrow: {
    height: getHeightWidth(true, 15.24),
    width: getHeightWidth(false, 14.24),
    resizeMode: 'contain',
  },
  image_profile: {
    height: getHeightWidth(true, 33),
    width: getHeightWidth(false, 33),
    borderRadius: getHeightWidth(true, 33) / 2,
    backgroundColor: colors.border,
  },
  text_name: {
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    color: colors.light_black,
    fontSize: fontSize.px_14,
  },
  text_online_duration: {
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    color: colors.light_gray_category,
    fontSize: fontSize.px_10,
  },
  image_menu: {
    height: getHeightWidth(true, 30),
    width: getHeightWidth(false, 16),
  },
  text_comment: {
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    color: colors.color_blue_dialog_main_lable,
    fontSize: fontSize.px_14,
    marginTop: getHeightWidth(true, 21),
  },
  vertical_divider: {
    width: 1,
    height: getHeightWidth(true, 50),
    backgroundColor: colors.gray_divider,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
    marginLeft: getHeightWidth(false, 12),
  },
  text_reply: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    fontWeight : fontWeight.weight_500,
    color: colors.color_blue_facebook_btn_border,
    textDecorationLine: 'underline',
    marginBottom: getHeightWidth(true, 17),
  },

  replyViewStyle : {
    flexDirection : 'row', 
    paddingVertical : getHeightWidth(true, 10), 
    backgroundColor : colors.gray_divider, 
    borderTopStartRadius : 10,
    borderTopEndRadius : 10
  },

  replyTextViewStyle : {
    flex :1, 
    marginLeft : getHeightWidth(true, 10)
  },

  replyTitleTextStyle : {
    color : colors.color_green, 
    fontSize : fontSize.px_15,
    fontWeight : fontWeight.weight_500
  },

  replySubTextStyle : {
    marginTop : getHeightWidth(true, 5), 
    color : colors.color_blue_dialog_main_lable,
    fontWeight : fontWeight.weight_500
  },

  replyCloseImageViewStyle : {
    height : getHeightWidth(true, 20), 
    width : getHeightWidth(true, 20),
    borderWidth : 1,
    borderColor : colors.color_blue_dialog_main_lable,
    borderRadius : getHeightWidth(true, 20) / 2,
    justifyContent : 'center',
    alignItems : 'center',
    marginHorizontal : getHeightWidth(true, 10),
  },

  replyCloseImageStyle : {
    height : getHeightWidth(true, 10), 
    width : getHeightWidth(false, 10)
  },
});

export default styles;