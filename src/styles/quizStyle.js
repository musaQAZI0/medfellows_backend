import {Dimensions, StyleSheet} from 'react-native';
import {fontSize, fonts, colors, fontWeight} from '../utils/theme';
import {getHeightWidth} from '../utils/utility';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.color_white,
    flex: 1,
    flexDirection: 'column',
  },
  img_background: {
    height: getHeightWidth(true, 80),    
  },
  text_heading: {
    // flex : 8,
    width : '65%',
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_22,
    color: colors.color_white,
    fontWeight : fontWeight.weight_500,
    alignItems : 'center',
    textAlign : 'center'
    // marginTop: getHeightWidth(true, 55),
    // marginLeft: getHeightWidth(false, 50),
  },
  text_skip_View_style : {
    // flex : 1,
    // alignItems : 'center', 
    position : 'absolute', 
    right : 10, 
    top : 25,
    // zIndex : 1
  },

  text_leave: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    color: colors.color_white,
    // marginTop: getHeightWidth(true, 63),
    // alignSelf: 'flex-end',
    // marginRight: getHeightWidth(false, 20),
  },
  question_lable_view: {
    height: getHeightWidth(true, 25),
    width: getHeightWidth(false, 135),
    backgroundColor: colors.color_question_lable,
    borderRadius: getHeightWidth(false, 4),
    position: 'absolute',
    top : getHeightWidth(true, 80) - getHeightWidth(true, 13),
    // bottom : -20,
    // left : '50%',
    // right : 50,
    zIndex: 1,
    // marginBottom : -10,
    // backgroundColor : 'red',
    justifyContent : 'center',
    alignSelf : 'center',
    // bottom : 0,
  },
  row_align_justify_center: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  style_align_justify_center: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingBottom : getHeightWidth(true, 20),
    zIndex: 1,
  },
  half_viewStyle : {
    alignItems: 'center',
    justifyContent: 'center',
    flex:1,
    paddingBottom : getHeightWidth(true, 20),
    zIndex: 1,
  },
  rightArrowContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingBottom : getHeightWidth(true, 10),
    // zIndex: 1,
  },
  lable_question: {
    fontFamily: fonts.Regular,
    color: colors.dark_blue,
    fontSize: fontSize.px_14,
    fontWeight : fontWeight.weight_600,
  },
  style_question: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    fontWeight : fontWeight.weight_500,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
    marginTop: getHeightWidth(true, 40),
  },
  option_card: {
    borderRadius: getHeightWidth(false, 4),
    borderColor: colors.light_white_font_color,
    borderWidth: 1,
    marginTop: getHeightWidth(true, 20),
    flex:1,
    justifyContent:'center',
    
  },
  commonImageQueContainerStyle : {
    // height : getHeightWidth(true, 150), 
    // width: getHeightWidth(true, 250),
    borderRadius: getHeightWidth(false, 4),
    borderColor: colors.color_black,
    borderWidth: 1,
    marginTop: getHeightWidth(true, 10),
  },
  commonImageQueStyle : {
    height : getHeightWidth(true, 150), 
    width: getHeightWidth(true, 250),
    borderRadius: getHeightWidth(false, 4),
    overflow : 'hidden'
    // borderColor: colors.color_black,
    // borderWidth: 1,
  },
  commonImageAnsStyle : {
    height : getHeightWidth(true, 100), 
    width: (Dimensions.get('screen').width - getHeightWidth(false,60)) / 2,
    borderRadius: getHeightWidth(false, 4)
  },
  right_ans_card: {
    borderRadius: getHeightWidth(false, 4),
    borderColor: colors.color_parrot_green_borders,
    borderWidth: 1,
    backgroundColor: colors.color_light_green,
    // marginTop: getHeightWidth(true, 0),
    zIndex: 0,
    flex:1,
    justifyContent:'center',
  },
  right_ans_text: {
    color: colors.color_green,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    fontSize: fontSize.px_18,
    marginHorizontal: getHeightWidth(false, 24),
    marginVertical: getHeightWidth(false, 15),
    textAlign: 'center',
  },
  wrong_ans_card: {
    borderRadius: getHeightWidth(false, 4),
    borderColor: colors.color_light_marun,
    borderWidth: 1,
    backgroundColor: colors.color_marun_wrong_ans,
    // marginTop: getHeightWidth(true, 20),
    zIndex: 0,
    flex : 1,
    justifyContent : 'center'
  },
  ans_card: {
    borderRadius: getHeightWidth(false, 4),
    borderColor: colors.light_purple,
    borderWidth: 1,
    backgroundColor: colors.light_purple,
    // marginTop: getHeightWidth(true, 9),
    zIndex: 0,
    flex:1,
    justifyContent:'center',
  },
  lable_your_ans: {
    color: colors.color_white,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    textAlign: 'center',
    marginVertical: getHeightWidth(true, 2),
    marginHorizontal: getHeightWidth(false, 12),
  },
  lable_correct_ans: {
    color: colors.color_green,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    textAlign: 'center',
    marginVertical: getHeightWidth(true, 2),
    marginHorizontal: getHeightWidth(false, 12),
  },
  card_your_ans_lable: {
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_light_marun,
    position: 'absolute',
    top: 10,
    zIndex: 1,
  },
  card_your_ans_lable1: {
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.dark_blue,
    position: 'absolute',
    top: 10,
    zIndex: 1,
  },
  card_right_ans_lable: {
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_parrot_green_borders,
    position: 'absolute',
    top: 10,
    zIndex: 1,
  },
  wrong_ans_text: {
    fontFamily : fonts.Regular,
    fontWeight : fontWeight.weight_500,
    color: colors.color_marun,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    marginHorizontal: getHeightWidth(false, 24),
    marginVertical: getHeightWidth(false, 15),
    textAlign: 'center',
  },
  ans_text: {
    fontFamily : fonts.Regular,
    fontWeight : fontWeight.weight_500,
    color: colors.dark_blue,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    marginHorizontal: getHeightWidth(false, 24),
    marginVertical: getHeightWidth(false, 15),
    textAlign: 'center',
  },
  option_view: {
    marginTop: getHeightWidth(true, 35),
  },
  text_options: {
    color: colors.dark_blue,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    fontSize: fontSize.px_18,
    marginHorizontal: getHeightWidth(false, 10),
    marginVertical: getHeightWidth(false, 15),
    textAlign: 'center',
  },
  text_comments: {
    color: colors.color_blue_dialog_main_lable,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_700,
    fontSize: fontSize.px_18,
    textAlign: 'center'
  },
  view_comments: {
    // marginHorizontal: getHeightWidth(false, 24),
    marginVertical: getHeightWidth(false, 15),
    // justifyContent : 'center'
  },
  lable_explanation: {
    color: colors.color_blue_dialog_main_lable,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    marginTop: getHeightWidth(true, 20),
  },
  text_explation_value: {
    fontFamily: fonts.Regular,
    // fontWeight : fontWeight.weight_500,
    color: colors.color_blue_dialog_main_lable,
    fontSize: fontSize.px_16,
    marginTop: getHeightWidth(false, 12),
  },

  row_timer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  view_circle_back: {
    height: getHeightWidth(true, 72),
    width: getHeightWidth(false, 72),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 40),
    marginRight: -getHeightWidth(false, 10),
  },
  
  view_circle_next: {
    height: getHeightWidth(true, 72),
    width: getHeightWidth(false, 72),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 40),
    marginLeft: -getHeightWidth(false, 10),
  },

  view_timer_circle: {
    height: getHeightWidth(true, 120),
    width: getHeightWidth(false, 120),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 60),
  },
  circle_back: {
    height: getHeightWidth(true, 72),
    width: getHeightWidth(false, 72),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 40),
    marginRight: getHeightWidth(false, 10),
  },
  circle_next: {
    height: getHeightWidth(true, 72),
    width: getHeightWidth(false, 72),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 40),
    marginLeft: getHeightWidth(false, 10),
  },

  next_image: {
    height: getHeightWidth(true, 16.14),
    width: getHeightWidth(false, 20.59),
    resizeMode: 'contain',
  },
  view_footer: {
    backgroundColor: colors.light_purple,
    height: getHeightWidth(true, 80),
  },
  image_bottom: {
    width: getHeightWidth(false, 390),
    height: getHeightWidth(true, 80),
    resizeMode: 'contain',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
   
  },
  bottom_view:{
    flexDirection: 'column',
    position: 'absolute',
    bottom: getHeightWidth(true, 0),
    width: '100%',
  },
  image_dialog_opener:{
    width: getHeightWidth(false, 90),
    height: getHeightWidth(true, 22),
    resizeMode: 'contain',
    marginTop: getHeightWidth(true, 9)
  },
  dialog_container:{
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  dialog_card:{
    backgroundColor: colors.color_white,
    height: getHeightWidth(true, 320),
    width: getHeightWidth(false, 390),
    borderTopLeftRadius: getHeightWidth(false, 14),
    borderTopRightRadius: getHeightWidth(false, 14)
  },
  horizontal_divider:{
    height: 1,
    backgroundColor: colors.light_white_font_color,
    marginTop: getHeightWidth(true, 20)
  },
  dialog_bottom_view:{
    height: getHeightWidth(true, 82),
    backgroundColor: colors.color_gray_dialog_bottom,
    position: 'absolute',
    bottom: getHeightWidth(true, 0),
    width: '100%',
    borderTopColor: colors.light_white_font_color,
    borderTopWidth: 1
  },
  send_comment_btn_view:{
    height: getHeightWidth(true, 44),
    width: getHeightWidth(false, 44),
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_parrot_green_borders,
    marginRight: getHeightWidth(false, 20)
  },
  image_up_arrow:{
    height: getHeightWidth(true, 15.24),
    width: getHeightWidth(false, 14.24),
    resizeMode: 'contain'
  },
  image_right_arrow:{
    position : 'absolute',
    right : 10,
    height: getHeightWidth(true, 20),
    width: getHeightWidth(false, 20),
  },
  row_dialog: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-between',
  },
});

export default styles;
