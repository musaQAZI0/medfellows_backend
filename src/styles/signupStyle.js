import {StyleSheet} from 'react-native';
import {getHeightWidth} from '../utils/utility';
import {colors, fontSize, fontWeight, fonts} from '../utils/theme';
import {commonString} from '../utils/commonStrings';
import { widthPercentageToDP } from '../utils/ResponsiveScreen';


const styles = StyleSheet.create({
  logo_style: {
    height: getHeightWidth(true, 31.54),
    width: getHeightWidth(false, 54.19),
  },
  logo_view: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: getHeightWidth(true, 20),
  },
  welcome_view: {
    marginTop: getHeightWidth(true, 26.46),
    marginHorizontal: getHeightWidth(false, 39),
    height: getHeightWidth(true, 85),
    justifyContent: 'space-between',
  },
  welcom_text_one: {
    fontSize: fontSize.px_20,
    fontFamily: fonts.Regular,
    color: colors.color_white,
    textAlign: 'center',
  },
  welcom_text_two: {
    fontSize: fontSize.px_16,
    fontFamily: fonts.Regular,
    color: colors.light_white_font_color,
    textAlign: 'center',
    marginTop: getHeightWidth(true, 26.46),
  },
  cardView: {
    borderRadius: getHeightWidth(false, 14),
    backgroundColor: colors.color_white,
    marginHorizontal: getHeightWidth(false, 15),
    marginTop: getHeightWidth(true, 28),
    flex: 1,
  },
  profile_img: {
    borderRadius: getHeightWidth(true, 120) / 2,
    backgroundColor: colors.light_white_font_color,
    height: getHeightWidth(true, 120),
    width: getHeightWidth(false, 120),
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected_image_view: {
    borderRadius: getHeightWidth(false, 60),
    backgroundColor: colors.light_white_font_color,
    height: getHeightWidth(true, 120),
    width: getHeightWidth(false, 120),
  },
  profile_img_view: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: getHeightWidth(true, 20),
  },
  add_img: {
    // textAlign : 'center',
    height: getHeightWidth(true, 40),
    width: getHeightWidth(false, 40),
    // marginTop: getHeightWidth(true, 28),
    // marginLeft: getHeightWidth(false, 40),
    // marginRight: getHeightWidth(false, 40),
  },
  add_photo_txt: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    // textAlign: 'center',
    color: colors.light_purple,
    marginTop: getHeightWidth(true, 10),
    // marginLeft: getHeightWidth(false, 29),
    // marginRight: getHeightWidth(false, 29),
  },
  form_view: {
    marginHorizontal: getHeightWidth(false, 20),
    marginBottom: getHeightWidth(true, 20),
  },

  rowSignInLable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: getHeightWidth(true, 30),
  },
  haveAccLable: {
    fontSize: fontSize.px_16,
    color: colors.light_white_font_color,
    fontFamily: fonts.Regular,
  },
  signInLable: {
    fontSize: fontSize.px_16,
    color: colors.color_white,
    fontFamily: fonts.Regular,
    fontWeight: fontWeight.weight_700,
    textDecorationLine: 'underline',
    marginLeft: getHeightWidth(false, 4),
  },
  editText: {
    // height: getHeightWidth(true,50),
    // backgroundColor:colors.color_white,
    // borderRadius: getHeightWidth(false,4),
    // borderColor: colors.light_white_font_color,
    // borderStyle: 'solid',
    // borderWidth: 1,
    // fontFamily: fonts.Regular,
    // marginTop: getHeightWidth(true, 10),
    // fontSize: fontSize.px_18,
    // paddingHorizontal: getHeightWidth(false, 0),
    // alignItems : 'center'

    flex: 1,
    flexDirection: 'row',
    borderColor: colors.light_white_font_color,
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: getHeightWidth(false, 10),
  },

  mobileNumTextStyle: {
    paddingLeft: widthPercentageToDP(2),
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    width: '100%',
    paddingVertical: getHeightWidth(true, 5),
  },
  row: {
    flexDirection: 'row',
  },
  phone_number_inner_view: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtCountryCode: {
    fontSize: fontSize.px_18,
    fontFamily: fonts.Regular,
    color: colors.dark_blue,
  },
  down_img: {
    height: getHeightWidth(true, 8),
    width: getHeightWidth(false, 10),
    marginLeft: getHeightWidth(false, 9),
  },
  verticalLine: {
    backgroundColor: colors.purple_line,
    height: getHeightWidth(true, 50),
    width: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: getHeightWidth(false, 10),
  },
  editTextLable: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    color: colors.color_black,
    marginTop: getHeightWidth(true, 15),
  },
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image_back: {
    height: getHeightWidth(true, 16),
    width: getHeightWidth(false, 18),
    resizeMode: 'contain',
    marginLeft: getHeightWidth(false, 20),
    marginTop: getHeightWidth(true, 30),
  },

  // Dropdown Style
  inputSearchStyle: {
    height: 40,
    borderBottomColor: colors.gray_divider,
    borderBottomWidth: getHeightWidth(true, 1),
  },

  iconStyle: {
    width: getHeightWidth(true, 15),
    height: getHeightWidth(true, 15),
    tintColor: colors.dark_blue,
  },

  dropdownButtonStyle: {
    width: '100%',
    height: 50,
    backgroundColor: colors.color_white,
    // borderRadius: 2,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  dropdownDialCodeViewStyle: {
    flexDirection: 'row',
    width: getHeightWidth(false, 70),
    alignItems: 'center',
  },

  dropdownButtonTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: colors.dark_blue,
  },

  dropdownMenuStyle: {
    backgroundColor: colors.light_purple,
    borderRadius: 5,
  },
  dropdownItemStyle: {
    // flex : 1,
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    // marginTop : getHeightWidth(true, 5),
    borderBottomColor: colors.purple_line,
    borderBottomWidth: 1,
  },
  dropdownItemTxtStyle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: '#151E26',
  },
  terms_condition_parent: {
    flexDirection: 'row',
    // alignItems: 'center',
    marginTop: getHeightWidth(true,15),
    overflow: 'hidden',
  },
  img_terms : {
    height: getHeightWidth(true,25),
    width: getHeightWidth(true,25),
    resizeMode: 'contain',
    marginEnd: getHeightWidth(false,10)
  },
  lbl_terms : {
    color: colors.color_black,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    textDecorationLine : 'underline'
  },
});

export default styles;
