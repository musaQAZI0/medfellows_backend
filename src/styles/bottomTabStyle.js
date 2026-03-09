import {getHeightWidth} from '../utils/utility';
import {colors, fontWeight} from '../utils/theme';
import {fonts} from '../utils/theme';
import {fontSize} from '../utils/theme';
import {StyleSheet} from 'react-native';
import imagePath from '../utils/imagePath';

const styles = StyleSheet.create({
  st_home: {
    height: getHeightWidth(true, 20),
    width: getHeightWidth(false, 17.3),
    marginTop : getHeightWidth(true, 15)
  },
  st_tab_icon: {
    height: getHeightWidth(true, 20),
    width: getHeightWidth(false, 31),
    marginTop : getHeightWidth(true, 15)
  },
  create_tab_icon: {
    height: getHeightWidth(true, 24),
    width: getHeightWidth(false, 31),
    marginTop : getHeightWidth(true, 15)
  },

  tab_view_style : {
    alignItems: 'center', 
    // width: getHeightWidth(false, 50),
    // height: getHeightWidth(true, 70),
    justifyContent: 'center', 
    // backgroundColor : 'red'
  },

  tab_bar_style: {
    height: getHeightWidth(true, 86),
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabbarInActiveLabelStyle: {
    fontSize: getHeightWidth(false,12),
    fontFamily : fonts.Regular,
    fontWeight : fontWeight.weight_600,
    color : colors.light_white_font_color,
    marginTop: getHeightWidth(true, 8)
  },
  tabbarActiveLabelStyle: {
    fontSize: getHeightWidth(false,12),
    fontWeight : fontWeight.weight_600,
    fontFamily : fonts.Regular,
    // color : colors.dark_blue,
    marginTop: getHeightWidth(true, 8)
  },

});

export default styles;
