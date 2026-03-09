import { getHeightWidth } from "../utils/utility";
import { colors, fontSize, fontWeight, fonts } from "../utils/theme";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  main_container:{
    // marginTop: getHeightWidth(true, 20),
    marginHorizontal: getHeightWidth(false, 15)
  },
  card_view:{
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 4),
    marginTop: getHeightWidth(true, 10),
    paddingHorizontal: getHeightWidth(false, 15),
    paddingVertical: getHeightWidth(true, 12),
  },
  section_card_view:{
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_section_card,
    marginTop: getHeightWidth(true, 10)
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
  card_inner_view:{
    marginHorizontal: getHeightWidth(false, 15),
    marginVertical: getHeightWidth(true, 12),
  },
  text_transaction_id:{
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    fontSize: fontSize.px_14,
    color: colors.color_blue_dialog_main_lable
  },
  text_date_time:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    color: colors.color_black,
    marginTop: getHeightWidth(true, 5)
  },
  text_membership_status:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    color: colors.dark_blue,
    marginTop: getHeightWidth(true, 5)
  },
  text_membership_amount:{  
    fontFamily: fonts.Bold,
    fontSize: fontSize.px_20,
    color: colors.color_blue_dialog_main_lable,
    marginRight: getHeightWidth(false, 15)
  },
  image_back: {
    height: getHeightWidth(true, 11),
    width: getHeightWidth(false, 6),
    resizeMode: 'contain'
  },
  row:{
    flexDirection: 'row'
  },
  row_date_time:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  row_amount:{
    flexDirection: 'row',
    alignItems: 'center'
  },
  text_membership_status_dialog:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    color: colors.color_blue_dialog_main_lable,
    marginTop: getHeightWidth(true, 5)
  },
  text_subscription_duration:{
    fontFamily: fonts.Semi_Bold,
    fontSize: fontSize.px_14,
    color: colors.light_black,
    marginTop: getHeightWidth(true, 5)
  },
  text_subscripion_category:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    color: colors.light_gray_category,
    marginTop: getHeightWidth(true, 5) 
  },
  horizontal_divider:{
    height: 1,
    backgroundColor: colors.light_white_font_color,
    marginTop: getHeightWidth(true, 20)
  },
  text_transaction_info:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    color: colors.light_black,
    marginTop: getHeightWidth(true, 15)
  },
  text_transaction_details:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_10,
    color: colors.light_gray_category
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
    width: getHeightWidth(false, 390)
  }


});

export default styles