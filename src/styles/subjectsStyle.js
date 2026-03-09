import {fontSize, fontWeight} from '../utils/theme';
import {getHeightWidth} from '../utils/utility';
import {fonts} from '../utils/theme';
import {colors} from '../utils/theme';
import {Dimensions, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  dialog_container:{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  welcome_view:{
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  text_medfellows:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_20,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center'
  },
  view_dialog_footer:{
    justifyContent: 'flex-end',
    flex: 1,
    marginBottom: getHeightWidth(true, 10)
  },
  text_introduce:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center'
  },
  welcome_image:{
    height: getHeightWidth(true, 340),
    width: getHeightWidth(false, 340),
    borderRadius: getHeightWidth(false, 14),
    borderColor: colors.color_white,
    borderWidth: 1,
  
  },
  image_close_view:{
    height: getHeightWidth(true, 30),
    width: getHeightWidth(false, 30),
    borderRadius: getHeightWidth(false, 20),
    zIndex: 1,
    backgroundColor: colors.color_white,
    top: getHeightWidth(true, -10),
    left: getHeightWidth(true, 15),
    alignItems: 'center',
    justifyContent: 'center'
  },
  image_close: {
    height: getHeightWidth(true, 16),
    width: getHeightWidth(false, 16),
    resizeMode: 'contain'
  },
  item_view: {
    marginTop: getHeightWidth(true, 10),
    paddingRight : getHeightWidth(false, 0.25),
    paddingLeft : getHeightWidth(false, 0.25),
  },
  card_view: {
    height: getHeightWidth(true, 160),
    width: (Dimensions.get('window').width / 2) - getHeightWidth(false, 1.25), // Adjust the width to account for margin
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_white,
    marginBottom: getHeightWidth(true, 0.5),
    marginLeft : getHeightWidth(false, 0.5),
    // alignItems : 'center',
    // justifyContent : 'center',
  },
  lock_view: {
    ...StyleSheet.absoluteFillObject,
    width: (Dimensions.get('window').width / 2) - getHeightWidth(false, 1.25), // Adjust the width to account for margin
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.light_blue_cover,
    marginBottom: getHeightWidth(true, 0.5),
    marginLeft : getHeightWidth(false, 0.5),
  },
  image_lock:{
    height: getHeightWidth(true, 24),
    width: getHeightWidth(false, 20),

  },
  item_image: {
    height: getHeightWidth(true, 90),
    width: getHeightWidth(true, 90),
    // alignSelf : 'center'
    // marginTop: getHeightWidth(true, 20),
  },
  item_image_view: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  item_text: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    color: colors.dark_blue,
    // marginTop: getHeightWidth(true, 14),
    // marginBottom: getHeightWidth(true, 19),
    textAlign: 'center',
    fontWeight: fontWeight.weight_500,
    marginBottom: getHeightWidth(false, 2),
    marginHorizontal : getHeightWidth(false, 4),

  },
  cat_label: {
    fontFamily: fonts.Bold,
    fontSize: fontSize.px_20,
    color: colors.dark_blue,
    textAlign: 'center',
    marginTop: getHeightWidth(true, 53),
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
