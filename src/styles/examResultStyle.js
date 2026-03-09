import { getHeightWidth } from "../utils/utility";
import { colors, fontSize, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card_view:{
    marginHorizontal: getHeightWidth(false, 15),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 14),
    marginTop: getHeightWidth(true, 20)
  },
  text_congratulations:{
    fontFamily: fonts.Semi_Bold,
    fontSize: fontSize.px_22,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center'
  },
  text_completed:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center'
  },
  image_progress_bar:{
    height: getHeightWidth(true, 190),
    width: getHeightWidth(false, 190)
  },
  top_bar_image:{
    paddingVertical: getHeightWidth(true, 30),
    alignItems : 'center',
    justifyContent : 'center',
    resizeMode: 'cover'
  },
  top_bar_lable:{
    fontFamily: fonts.Regular,
    color: colors.color_white,
    fontSize: fontSize.px_20,
    textAlignVertical: 'center',
    
    // marginTop: getHeightWidth(true, 53)
  },
  
});

export default styles;