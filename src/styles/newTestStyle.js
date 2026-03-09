import {fontSize} from '../utils/theme';
import {getHeightWidth} from '../utils/utility';
import {fonts} from '../utils/theme';
import {colors} from '../utils/theme';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  card_view: {
    height: getHeightWidth(true, 160),
    width: getHeightWidth(false, 110),
    borderRadius: getHeightWidth(false, 4),
    backgroundColor: colors.color_white,
    marginBottom: getHeightWidth(true, 10),
    marginRight: getHeightWidth(false, 10),
  },
  item_view: {
    marginTop: getHeightWidth(true, 19),
    marginLeft: getHeightWidth(false, 20),
    marginRight: getHeightWidth(false, 10),
  },
  item_image: {
    height: getHeightWidth(true, 65),
    width: getHeightWidth(false, 66),
    marginTop: getHeightWidth(true, 20),
  },
  item_image_view: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  item_text: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    color: colors.dark_blue,
    marginTop: getHeightWidth(true, 14),
    marginBottom: getHeightWidth(true, 19),
    textAlign: 'center',
    fontWeight: '500'
  },
  cat_label: {
    fontFamily: fonts.Bold,
    fontSize: fontSize.px_20,
    color: colors.dark_blue,
    textAlign: 'center',
    marginTop: getHeightWidth(true, 53),
  },
});

export default styles;
