import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { getHeightWidth } from "../utils/utility";
import { colors,fontSize,fontWeight,fonts } from "../utils/theme";
import imagePath from '../utils/imagePath';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from '../utils/ResponsiveScreen';
import commonStyle from '../styles/commonStyles'

const CustomButtonRound = ({text,onPress,marginTop,marginBottom, imageIcon}) => {
  return (
    <View style = {{marginTop : marginTop != undefined ? marginTop : 0, marginBottom : marginBottom != undefined ? marginBottom : 0}}>
      <TouchableOpacity style={[styles.submitButton, commonStyle.shadowRound]} onPress={onPress} activeOpacity={0.9}>
          {/* <Text style={styles.btnText}>{text}</Text> */}
          <Image
            source={imageIcon}
            style={styles.imageStyle}
            resizeMode='contain'
          />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  submitButton: {
    backgroundColor: colors.dark_blue,
    height: getHeightWidth(true,50),
    width: getHeightWidth(true,50),
    // marginTop: getHeightWidth(true,20),
    borderRadius : getHeightWidth(true,50)/2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText:{
    color: colors.color_white,
    fontSize: fontSize.px_18,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    textAlign: 'center'
   },
   imageStyle : {
    height : hp(2), 
    width : hp(2), 
    tintColor : colors.color_white
   },
});

export default CustomButtonRound