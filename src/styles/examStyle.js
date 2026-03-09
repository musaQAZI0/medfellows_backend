import { getHeightWidth } from "../utils/utility";
import { colors, fontSize, fontWeight, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container:{
    marginHorizontal: getHeightWidth(false, 15)
  },
  text_section:{
    marginHorizontal: getHeightWidth(false, 22),
    marginVertical: getHeightWidth(true, 4),
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    fontWeight : fontWeight.weight_400,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center'
  },
  section_card_view:{
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_section_card,
    marginTop: getHeightWidth(true, 10)
  },
  card_view:{
    borderTopLeftRadius: getHeightWidth(false, 4),
    borderBottomLeftRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_white,
    marginTop: getHeightWidth(true, 10),
  },
  card_inner_view:{
    marginHorizontal: getHeightWidth(false, 15),
    marginVertical: getHeightWidth(true, 12),
  },
  percentage_card:{
    flex : 1,
    backgroundColor: colors.dark_blue,
    borderTopRightRadius: getHeightWidth(false, 4),
    borderBottomRightRadius: getHeightWidth(false, 4),
    width: getHeightWidth(false, 90),
    height: '100%',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  image_back: {
    height: getHeightWidth(true, 11),
    width: getHeightWidth(false, 6),
    marginRight: getHeightWidth(false, 10),
    position : 'absolute',
    right : 0,
  },
  text_exam_topic:{
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_600,
    fontSize: fontSize.px_14,
    color: colors.dark_blue
  },
  text_topic_desc:{
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    fontSize: fontSize.px_12,
    color: colors.color_black,
    marginVertical : getHeightWidth(false, 5)
  },
  text_percentage:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    fontWeight : fontWeight.weight_600,
    color: colors.color_white,
  },
  text_marks:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    fontWeight : fontWeight.weight_500,
    color: colors.color_white
  },
  text_date_time:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    fontWeight : fontWeight.weight_400,
    color: colors.color_black
  },
  column:{
    flexDirection: 'column'
  },
  row:{
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center'
  },
  row_percentage_card:{
    // flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    zIndex: 1,
   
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
  btnBeginViewStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: colors.dark_blue,
    width: getHeightWidth(false, 110),
    paddingVertical: getHeightWidth(true, 5),
    borderRadius: getHeightWidth(true, 4),
    // marginBottom: getHeightWidth(true, 10),
},
lblBeginTextStyle: {
  color: colors.color_white,
  fontFamily: fonts.Regular,
  fontSize: fontSize.px_14,
  fontWeight: fontWeight.weight_500
},
});

export default styles;