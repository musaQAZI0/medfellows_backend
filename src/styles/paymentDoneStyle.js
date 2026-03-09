import { StyleSheet } from "react-native";
import { colors,fontSize,fonts } from "../utils/theme";
import { getHeightWidth } from "../utils/utility";

const styles = StyleSheet.create({
  align_justify_center:{
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  },
  image_payment_done:{
    height: getHeightWidth(true, 231),
    width: getHeightWidth(false, 246),
    resizeMode: 'contain'
  },
  text_thank_you:{
    fontFamily: fonts.Bold,
    color: colors.color_white,
    fontSize: fontSize.px_30,
    marginTop: getHeightWidth(true, 40)
  },
  text_purchase_complete:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_15,
    color: colors.light_white_font_color,
    marginTop: getHeightWidth(true, 15)
  },
  submitButton: {
    backgroundColor: colors.purple_line,
    borderRadius : getHeightWidth(false, 4),
    alignItems: 'center',
    justifyContent: 'center',
    width: getHeightWidth(false, 302),
    marginTop: getHeightWidth(true, 20),
  },
  btnText:{
    color: colors.dark_blue,
    fontSize: fontSize.px_18,
    fontFamily: fonts.Regular,
    textAlign: 'center',
    marginVertical: getHeightWidth(true, 14)
   },
   row:{
    flexDirection: 'row'
   }
});

export default styles;