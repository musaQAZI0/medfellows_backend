import {getHeightWidth, getLoginType} from '../utils/utility';
import {colors, fontSize, fontWeight, fonts} from '../utils/theme';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  card_view: {
    // marginHorizontal : getHeightWidth(false, 10),
    // height : getHeightWidth(true, 180),
    // borderWidth : 1,
    // borderColor : colors.dark_blue,
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_white,
    // marginHorizontal: getHeightWidth(false, 10),
    marginTop: getHeightWidth(true, 20),
  },
  item_text_plan_duration: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_18,
    fontWeight : fontWeight.weight_500,
    color: colors.dark_blue,
    // marginTop: getHeightWidth(true, 15),
  },
  item_text_dollar: {
    // fontFamily: fonts.Bold,
    fontSize: fontSize.px_20,
    fontWeight : fontWeight.weight_700,
    color: colors.dark_blue,
  },
  item_text_plan_value: {
    // fontFamily: fonts.Bold,
    fontSize: fontSize.px_30,
    fontWeight : fontWeight.weight_700,
    color: colors.dark_blue,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    // marginBottom: getHeightWidth(true, 15)
  },
  column: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  button_view: {
    // alignItems: 'stretch',
    // flex: 1,
    // justifyContent: 'space-around',
    // marginBottom: getHeightWidth(true, 30),
  },
});

export default styles;
