import { getHeightWidth } from "../utils/utility";
import { colors, fontSize, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
  card_view:{
    backgroundColor: colors.color_white,                 
    borderRadius: getHeightWidth(false, 4),
    marginTop: getHeightWidth(true, 10)

  },
  view_justify_align_center:{   
    justifyContent: 'center',
    alignItems: 'center'
  },
  row:{
    flexDirection: 'row',
    flex: 1,                  
    alignItems: 'center',
    marginVertical: getHeightWidth(true, 15)
  },
  item_text:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_20,
    color: colors.color_blue_dialog_main_lable,
    marginLeft: getHeightWidth(false, 15)
  },
  item_image:{
    height: getHeightWidth(true, 30),
    width: getHeightWidth(false, 30),
    resizeMode: 'contain',
    marginLeft: getHeightWidth(false, 15)
  },
  image_arrow:{
    height: getHeightWidth(true, 14),
    width: getHeightWidth(false, 8),
    resizeMode: 'contain',
  },
  arrow_image_view:{
    alignItems: 'flex-end',
    justifyContent: 'flex-end', 
    flex: 1,
    marginRight: getHeightWidth(false, 18)
  }
});

export default styles;