import { StyleSheet } from "react-native";
import { colors, fontSize, fontWeight, fonts } from "../utils/theme";
import { getHeightWidth } from "../utils/utility";

const styles = StyleSheet.create({
  card_view:{
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 4),
    marginTop: getHeightWidth(true, 15),
    padding: getHeightWidth(false, 15),
  },
  card_inner_view:{
    marginHorizontal: getHeightWidth(false, 15),
    marginVertical: getHeightWidth(true, 15),
  },
  row:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inner_row:{
    flexDirection: 'row'
  },
  text_subscription_duration:{
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_600,
    fontSize: fontSize.px_16,
    color: colors.color_blue_dialog_main_lable
  },
  text_subscription_category:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    fontWeight : fontWeight.weight_400,
    color: colors.color_blue_dialog_main_lable,
    // marginTop: getHeightWidth(true, 5)
  },
  text_subscription_amount:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    fontWeight : fontWeight.weight_600,
    color: colors.color_blue_dialog_main_lable,
    // marginTop: getHeightWidth(true, 5)
  },
  image_delete:{
    height: getHeightWidth(true, 16),
    width: getHeightWidth(false, 13),
    resizeMode: 'contain',
    marginRight: getHeightWidth(false, 4)
  },
  text_cart_total:{
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    fontWeight : fontWeight.weight_500,
    color: colors.color_blue_dialog_main_lable
  },
  text_total_amount:{
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_700,
    fontSize: fontSize.px_20,
    color: colors.color_blue_dialog_main_lable
  },

  button_view: {
    // alignItems: 'stretch',
    justifyContent: 'flex-end',
    // flex: 1,
    
  },
  bottom_card:{
    justifyContent : 'flex-end',
    backgroundColor  : colors.color_white,
    marginTop: getHeightWidth(false, 15),
    padding : getHeightWidth(false, 15),
  }

});

export default styles;