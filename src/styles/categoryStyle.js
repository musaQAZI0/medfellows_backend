import {fontSize} from '../utils/theme';
import {getHeightWidth} from '../utils/utility';
import {fonts} from '../utils/theme';
import {colors} from '../utils/theme';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({

  cat_label: {
    fontFamily: fonts.Bold,
    fontSize: fontSize.px_20,
    color: colors.dark_blue,
    textAlign: 'center',
    marginTop: getHeightWidth(true, 53),
  },
  image_bottom:{
    width: getHeightWidth(false, 390),
    height: getHeightWidth(true, 80),
    resizeMode: 'contain',

  }
});

export default styles;
