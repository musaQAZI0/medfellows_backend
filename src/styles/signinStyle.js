import { getHeightWidth } from "../utils/utility";
import { colors,fontSize,fontWeight,fonts } from "../utils/theme";
import { StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const styles = StyleSheet.create({
  logo_style : {
    height : getHeightWidth(true,31.54),
    width : getHeightWidth(false,54.19)
  },
  tagline_style : {
    fontSize : fontSize.px_20,
    color : colors.light_white_font_color,
    fontFamily : fonts.Regular,
    textAlign : 'center',marginVertical : getHeightWidth(true,24.2)
  },

  card_view:{
    borderRadius: getHeightWidth(false,14),
    backgroundColor: colors.color_white,
    marginHorizontal: getHeightWidth(false,15),
    marginTop: getHeightWidth(true,15),
    // height: getHeightWidth(true, 230)
  },
  card_inner_view:{
    marginTop: getHeightWidth(true, 27),
    marginHorizontal: getHeightWidth(false, 20),
    marginBottom: getHeightWidth(true, 30)
  },
  selected_tab_text:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    color: colors.dark_blue
  },
  unselected_tab_text:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    color: colors.color_gray_placeholder
  },
  tab_line:{
    height: getHeightWidth(true, 3),
    width : getHeightWidth(true, 127),
    backgroundColor: colors.dark_blue,
    marginTop: getHeightWidth(true, 8),
   },
  editText: {
    height: getHeightWidth(true,50),
    backgroundColor:colors.color_white,
    borderRadius: getHeightWidth(false,4),
    borderColor: colors.light_white_font_color,
    borderStyle: 'solid',
    borderWidth: 1,
    fontFamily: fonts.Regular,
    marginTop: getHeightWidth(true, 20),
    fontSize: fontSize.px_18,
    paddingHorizontal: getHeightWidth(false, 15)
  },

   orLabel:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    color: colors.color_white
   },
   orView:{
    alignItems: 'center',
    justifyContent: 'center',
    height: getHeightWidth(true,36),
    width: getHeightWidth(false,60)
   },
   dividerView:{
    marginTop: getHeightWidth(true, 20),
    // marginHorizontal: getHeightWidth(false, 20)
   },
   horizontalLine:{
    width: getHeightWidth(false,145),
    height: 1,
    backgroundColor: colors.purple_line
  },
  row:{
    flexDirection: 'row'
  },
  column:{
    flexDirection: 'column'
  },
  txtCountryCode:{
    fontSize: fontSize.px_18,
    fontFamily: fonts.Regular,
    color: colors.dark_blue,
  },
  phone_number_inner_view:{
    justifyContent: 'center',
    alignItems: 'center',
  },
  down_img:{
    height: getHeightWidth(true, 8),
    width: getHeightWidth(false, 10),
    marginLeft: getHeightWidth(false, 9)
  },
  verticalLine:{
    backgroundColor: colors.purple_line,
    height: getHeightWidth(true, 28),
    width: 1,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: getHeightWidth(false, 10)
   },
  horizontalLineView:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  googleBtnView:{
    borderRadius: getHeightWidth(false, 7),
    height: getHeightWidth(true,50),
    marginHorizontal: getHeightWidth(false, 20),
    marginTop: getHeightWidth(true, 15),
    marginBottom: getHeightWidth(true, 15),
    alignItems: "center",
    justifyContent: "center",
    borderColor: colors.border,
    borderStyle: 'solid',
    borderWidth: 1,
    backgroundColor: colors.color_white
  },
  socialRow:{
    flexDirection:'row',
    alignItems: 'center',
    marginHorizontal: getHeightWidth(false, 24),
  },

  socialText: {
    // flex: 1,
    marginLeft : getHeightWidth(false, 5),
    justifyContent: "center",
    alignItems: "center"
  },
  txtFaceBookLoginBtn:{
    fontSize: fontSize.px_18,
    color: colors.color_white,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    marginLeft: 2,
   },
   txtGoogleLoginBtn:{
    fontSize: fontSize.px_18,
    color: colors.dark_blue,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
   },
   faceBookBtnView:{
    borderRadius: getHeightWidth(false, 7),
    height: getHeightWidth(true, 50),
    marginHorizontal: getHeightWidth(false, 20),
    marginTop: getHeightWidth(true, 15),
    alignItems: "center",
    justifyContent: "center",
    borderColor: colors.color_blue_facebook_btn_border,
    borderStyle: 'solid',
    borderWidth: 1,
    backgroundColor:colors.color_blue_facebook_btn
  },
  socialIconImage: {
    height: getHeightWidth(true, 13),
    width: getHeightWidth(false,13),
  },
  facebookImage: {
    height: getHeightWidth(true, 13),
    width: getHeightWidth(false,13),
  },
  rowSignUp: {
    flexDirection: 'row',
    alignItems:"center",
    justifyContent:"center",
    marginTop: getHeightWidth(true, 20),
    // marginBottom: getHeightWidth(true, 36)
  },
  notAMemberLabel:{
    fontSize: fontSize.px_16,
    color: colors.light_white_font_color,
    fontFamily: fonts.Regular
  },
  signUpLable:{
    fontSize: fontSize.px_16,
    color: colors.color_white,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_700,
    textDecorationLine: 'underline',
    marginLeft: getHeightWidth(false, 4)
  },
  image_back: {
    height: getHeightWidth(true, 16),
    width: getHeightWidth(false, 18),
    resizeMode: 'contain',
    marginLeft: getHeightWidth(false, 20),
    marginTop: getHeightWidth(true, 30)
  },

  //
  terms_condition_parent: {
    flexDirection: 'row',
    // alignItems: 'center',
    marginTop: getHeightWidth(true,15),
    overflow: 'hidden',
    marginHorizontal: getHeightWidth(false, 20),
  },
  img_terms : {
    height: getHeightWidth(true,25),
    width: getHeightWidth(true,25),
    resizeMode: 'contain',
    marginEnd: getHeightWidth(false,10),
    tintColor : colors.color_white
  },
  lbl_terms : {
    color: colors.color_white,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    textDecorationLine : 'underline',
  },
})

export default styles