import { getHeightWidth } from "../utils/utility";
import { colors, fontSize, fontWeight, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  text_medfellows:{
    marginTop: getHeightWidth(true, 53),
    fontSize: fontSize.px_50,
    color: colors.dark_blue,
    textAlign: 'center',
    fontFamily: fonts.Bold
  },
  profile_img:{
    borderRadius: getHeightWidth(false, 70),
    backgroundColor: colors.light_white_font_color,
    height: getHeightWidth(true, 120),
    width: getHeightWidth(false, 120),
  },
  edit_view:{
    height: getHeightWidth(true, 35),
    width: getHeightWidth(false, 35),
    borderRadius: getHeightWidth(false, 30),
    backgroundColor: colors.dark_blue,
    position: 'absolute',
    bottom: -5,
    right: getHeightWidth(false, 150)
  },
  image_edit:{
    height: getHeightWidth(true, 16),
    width: getHeightWidth(false, 18),
    resizeMode: 'contain'
  },
  text_username:{
    // fontFamily: fonts.Semi_Bold,
    fontWeight : fontWeight.weight_600,
    fontSize: fontSize.px_14,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
    marginTop: getHeightWidth(true, 11)
  },
  text_profile_tabs:{
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    fontSize: fontSize.px_16,
    color: colors.color_blue_dialog_main_lable,
    
  },
  image_back: {
    height: getHeightWidth(true, 11),
    width: getHeightWidth(false, 6),
    resizeMode: 'contain',
    marginRight: getHeightWidth(false, 24)
  },
  horizontal_divider:{
    width: getHeightWidth(false, 320),
    height: 1,
    backgroundColor: colors.gray_divider,
    marginTop: getHeightWidth(true, 20)
  },
  card_view:{
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 14),
    marginTop: getHeightWidth(true, 20),
    marginHorizontal: getHeightWidth(false, 15)
  },
  text_logout:{
    fontSize: fontSize.px_16,
    color: colors.red,
    fontFamily: fonts.Regular
  },
  row:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: getHeightWidth(true, 20)
  },
  text_delete_account:{
    fontFamily:fonts.Regular,
    fontWeight : fontWeight.weight_500,
    fontSize:fontSize.px_14,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginTop: getHeightWidth(true, 20),
    // marginBottom: getHeightWidth(true, 50)
  },
  align_justify_center:{
    alignItems: 'center',
    justifyContent: 'center'
  },
  align_justify_center_flex:{
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  },
  selected_image_view:{
    borderRadius: getHeightWidth(false, 60),
    backgroundColor: colors.light_white_font_color,
    height: getHeightWidth(true, 120),
    width: getHeightWidth(false, 120),
  },

});

export default styles;