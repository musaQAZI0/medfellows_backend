import { getHeightWidth } from "../utils/utility";
import { colors, fontSize, fontWeight, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";
import { heightPercentageToDP } from "../utils/ResponsiveScreen";


const styles = StyleSheet.create({
  card_view: {
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 4),
    marginTop: getHeightWidth(true, 10)

  },
  view_justify_align_center: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  row: {
    height: getHeightWidth(true, 50),
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
  },
  item_text: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    fontWeight: fontWeight.weight_500,
    color: colors.color_blue_dialog_main_lable,
    marginLeft: getHeightWidth(false, 15)
  },
  item_image: {
    height: getHeightWidth(true, 25),
    width: getHeightWidth(true, 25),
    marginLeft: getHeightWidth(false, 15)
  },
  image_arrow: {
    height: getHeightWidth(true, 14),
    width: getHeightWidth(false, 8),
    resizeMode: 'contain',
  },
  arrow_image_view: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    flex: 1,
    marginRight: getHeightWidth(false, 18)
  },
  resumeViewStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginVertical: getHeightWidth(true, 10),
    paddingVertical: getHeightWidth(true, 5),
    paddingHorizontal: getHeightWidth(false, 10),
    backgroundColor: colors.purple_line,
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: colors.dark_blue
  },
  resumeDescTextStyle: {
    marginRight: getHeightWidth(false, 5)
  },
  resumeBtnViewStyle: {
    backgroundColor: colors.dark_blue,
    paddingHorizontal: getHeightWidth(false, 10),
    paddingVertical: getHeightWidth(true, 5),
    borderRadius: 5,
  },
  resumeBtnTextStyle: {
    color: colors.color_white,
    fontWeight: fontWeight.weight_500,
    textAlign : 'center'
  },

  lblSearchStyle: {
    height: getHeightWidth(true, 50),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 4),
    borderColor: colors.light_white_font_color,
    borderStyle: 'solid',
    borderWidth: 1,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    paddingHorizontal: getHeightWidth(false, 15),
},
searchContainerStyle: {
  borderRadius: heightPercentageToDP(8) / 2,
  alignItems: 'center',
  justifyContent: 'center',
  position : 'absolute', 
  bottom : 10, 
  right : 20,
},
});

export default styles;