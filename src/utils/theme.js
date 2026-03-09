import { Platform } from "react-native"
import { getHeightWidth } from "./utility"

const colors = {
  color_white : '#ffffff',
  color_black : '#000000',
  light_purple : '#E7E7F2',
  light_purple_opacity : '#E7E7F270',
  dark_blue : '#2B2D6E',
  light_white_font_color : '#B3B3CB',
  color_gray_placeholder : '#A3A3A3',
  purple_line : '#CDCDDF',
  border : '#0000004D',
  color_purple_google_btn : '#EDEDF7',
  color_blue_facebook_btn : '#1877F2',
  color_blue_facebook_btn_border : '#6F709C',
  color_blue_dialog_main_lable : '#1D1F4B',
  color_question_lable : '#DEDEEE',
  color_parrot_green_borders : '#65E5CD',
  color_parrot_green_borders_opacity : '#65E5CD70',
  color_light_green : '#C8F6ED',
  color_green : '#24524A',
  color_light_marun : '#FF87A1',
  color_marun_wrong_ans : '#FFD4DD',
  color_marun_wrong_ans_opacity : '#FFD4DD70',
  color_marun : '#5C313A',
  color_off_white : '#EEEEEE',
  light_blue_cover : '#2B2D6ECC',
  violate_blue: '#0F1028',
  gray_divider: '#D9D9D9',
  red: '#FF1414',
  light_black: '#292929',
  light_gray_category: '#757575',
  color_section_card: '#B3B3CB66',
  color_parrot_green: '#459C8B',
  color_gray_dialog_bottom: '#F8F8F8',
  color_light_transperent : 'rgba(52, 52, 52, 0.1)',
  
  

}

const fonts ={
  Black : Platform.OS == 'ios' ?  'INTER-BLACK' : 'black',
  Bold : Platform.OS == 'ios' ? 'INTER-BOLD' : 'bold',
  Extra_Bold : Platform.OS == 'ios' ? 'INTER-EXTRABOLD' : 'extra_bold',
  Extra_Light : Platform.OS == 'ios' ? 'INTER-EXTRALIGHT' : 'extra_light',
  LIGHT : Platform.OS == 'ios' ? 'INTER-LIGHT' :'light',
  Medium : Platform.OS == 'ios' ? 'INTER-MEDIUM' : 'medium',
  Regular : Platform.OS == 'ios' ? 'INTER-REGULAR' : 'regular',
  Semi_Bold : Platform.OS == 'ios' ? 'INTER-SEMIBOLD' : 'semi_bold',
  Thin : Platform.OS == 'ios' ? 'INTER-THIN': 'thin',
}

const fontWeight = {
  weight_400 : '400',
  weight_500 : '500',
  weight_600 : '600',
  weight_700 : '700',
}

const fontSize = {
  px_20 : getHeightWidth(false,20),
  px_12 : getHeightWidth(false,12),
  px_18 : getHeightWidth(false,18),
  px_14 : getHeightWidth(false,14),
  px_16 : getHeightWidth(false,16),
  px_22 : getHeightWidth(false,22),
  px_30 : getHeightWidth(false,30),
  px_50 : getHeightWidth(false,50),
  px_8 : getHeightWidth(false,8),
  px_9 : getHeightWidth(false,9),
  px_10 : getHeightWidth(false,10),
  px_15 : getHeightWidth(false,15),
  px_18 : getHeightWidth(false,18),
}

export {colors,fonts,fontSize, fontWeight}