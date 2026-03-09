import { getHeightWidth } from "../utils/utility";
import { colors, fontSize, fontWeight, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card_view:{
    borderRadius: getHeightWidth(false, 14),
    backgroundColor: colors.color_white,
    marginHorizontal: getHeightWidth(false, 15),
    marginTop: getHeightWidth(true, 20)

  },
  dialog_card_view:{
    // flex : 1,
    borderRadius: getHeightWidth(false, 14),
    backgroundColor: colors.color_white,
    marginHorizontal: getHeightWidth(false, 15),
    marginTop: getHeightWidth(true, 10),
    width: getHeightWidth(false, 360),
    height : '50%'
  },
  top_bar_image:{
    height: getHeightWidth(true, 70),
    alignItems : 'center',
    justifyContent : 'center',
  },
  top_bar_lable:{
    fontFamily: fonts.Regular,
    color: colors.color_white,
    fontSize: fontSize.px_20,
    textAlign: 'center',
    // marginTop: getHeightWidth(true, 53)
    // justifyContent : 'center'
  },
  image_arrow:{
    height: getHeightWidth(true, 14),
    width: getHeightWidth(false, 8),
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
    fontWeight : fontWeight.weight_500,
    paddingHorizontal: getHeightWidth(false, 15),
  },
  editTextLable: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    color: colors.color_black,
    fontWeight : fontWeight.weight_400, 
    marginTop: getHeightWidth(true, 15)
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
  arrow_image_view:{
    alignItems: 'flex-end',
    justifyContent: 'flex-end', 
    flex: 1,
    marginRight: getHeightWidth(false, 18)
  },
  dialog_container:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
},
dialog_image:{
  height: getHeightWidth(true, 30),
  width: getHeightWidth(false, 34),
  resizeMode: 'contain',
},
dialog_text:{
  flex : 1, 
  fontFamily: fonts.Regular,
  fontSize: fontSize.px_18,
  color: colors.dark_blue,
  marginLeft: getHeightWidth(false, 10),
  flexWrap : 'wrap'
},
dialog_header:{
  fontFamily: fonts.Regular,
  fontSize: fontSize.px_16,
  color: colors.color_blue_dialog_main_lable,
  textAlign: 'center',
  marginTop: getHeightWidth(true, 20)
},
image_search:{
  height: getHeightWidth(true, 14),
  width: getHeightWidth(false, 14),
  resizeMode: 'contain'
},
image_checkbox:{
  height: getHeightWidth(true, 20),
  width: getHeightWidth(false, 20),
  resizeMode: 'contain'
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
  fontWeight : fontWeight.weight_500,
  fontSize: fontSize.px_18,
  textAlign:'center',
},
dialog_alingn_end_image_view:{
  alignItems: 'flex-end',
  justifyContent: 'flex-end', 
  flex: 1,
  marginRight: getHeightWidth(false, 18),
}
});

export default styles;