import { getHeightWidth } from "../utils/utility";
import { colors,fontSize, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card_view:{
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 14),
    marginHorizontal: getHeightWidth(false, 15),
    marginTop: getHeightWidth(true, 20)
  },
  text_enter_payment:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    color: colors.light_white_font_color
  },
  image_down_arrow:{
    height: getHeightWidth(true, 14),
    width: getHeightWidth(false, 8),
    resizeMode: 'contain'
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
    width: getHeightWidth(false, 150)
  },
  editTextLable: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    color: colors.color_black,
    marginTop:getHeightWidth(true, 15)
  },
  row:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
});

export default styles;