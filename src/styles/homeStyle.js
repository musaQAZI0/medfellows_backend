import {fontSize, fontWeight} from '../utils/theme';
import {getHeightWidth} from '../utils/utility';
import {fonts} from '../utils/theme';
import {colors} from '../utils/theme';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  dialog_container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  welcome_view: {
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  text_medfellows: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_20,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
  },
  view_dialog_footer: {
    justifyContent: 'flex-end',
    flex: 1,
    marginBottom: getHeightWidth(true, 10),
  },
  text_introduce: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
  },
  welcome_image: {
    height: getHeightWidth(true, 340),
    width: getHeightWidth(false, 340),
    borderRadius: getHeightWidth(false, 14),
    borderColor: colors.red,
    borderWidth: 1,
  },
  image_close_view: {
    height: getHeightWidth(true, 30),
    width: getHeightWidth(false, 30),
    borderRadius: getHeightWidth(false, 20),
    zIndex: 1,
    backgroundColor: colors.color_white,
    top: getHeightWidth(true, -10),
    left: getHeightWidth(true, 15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  image_close: {
    height: getHeightWidth(true, 16),
    width: getHeightWidth(false, 16),
    resizeMode: 'contain',
  },
  card_view: {
    height: getHeightWidth(true, 160),
    width: getHeightWidth(false, 110),
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_white,
    marginBottom: getHeightWidth(true, 10),
    marginRight: getHeightWidth(false, 10),
    justifyContent : 'center'
  },
  lock_view: {
    ...StyleSheet.absoluteFillObject,
    // width: getHeightWidth(false, 110),
    borderRadius: getHeightWidth(false, 4),
    marginBottom: getHeightWidth(true, 10), 
    marginRight: getHeightWidth(false, 10),
  },
  image_lock: {
    height: getHeightWidth(true, 24),
    width: getHeightWidth(false, 20),
  },
  item_view: {
    marginTop: getHeightWidth(true, 10),
    marginHorizontal: getHeightWidth(false, 20),
    // marginRight: getHeightWidth(false, 10),
  },
  item_image: {
    height: getHeightWidth(true, 65),
    width: getHeightWidth(false, 66),
    // marginTop: getHeightWidth(true, 20),
  },
  item_image_view: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  item_text: {
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    fontSize: fontSize.px_16,
    color: colors.dark_blue,
    // marginTop: getHeightWidth(true, 14),
    // marginBottom: getHeightWidth(true, 19),
    textAlign: 'center',
    marginBottom: getHeightWidth(false, 2),
    marginHorizontal : getHeightWidth(false, 2),
  },
  cat_label: {
    fontFamily: fonts.Bold,
    fontSize: fontSize.px_20,
    color: colors.dark_blue,
    textAlign: 'center',
    // marginTop: getHeightWidth(true, 53),
  },
  image_back: {
    height: getHeightWidth(true, 14.09),
    width: getHeightWidth(false, 16),
    resizeMode: 'contain',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: getHeightWidth(true, 53),
  },
  textContainer: {
    flex: 2, // Take 1/2 of the available space
    justifyContent: 'center',
  },
  dialog_image_view:{
    height: getHeightWidth(true, 340),
    width: getHeightWidth(false, 340),
    borderRadius: getHeightWidth(false, 14),
    borderColor: colors.color_white,
    borderWidth: 1,
  },
  resumeViewStyle : {
    alignItems : 'center', 
    justifyContent : 'center',
    flexDirection : 'row',
    marginVertical : getHeightWidth(true, 10),
    paddingVertical : getHeightWidth(true, 5),
    paddingHorizontal : getHeightWidth(false, 10),
    backgroundColor : colors.purple_line,
    borderRadius : 5,
    borderWidth : 0.5,
    borderColor : colors.dark_blue
  },
  resumeDescTextStyle : {
    marginRight : getHeightWidth(false, 5)
  },
  resumeBtnViewStyle : {
    backgroundColor : colors.dark_blue, 
    paddingHorizontal : getHeightWidth(false, 10),
    paddingVertical : getHeightWidth(true, 5),
    borderRadius : 5,
  },
  resumeBtnTextStyle : {
    color : colors.color_white, 
    fontWeight : fontWeight.weight_500,
    textAlign : 'center'
  },

});

export default styles;
