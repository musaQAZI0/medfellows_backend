import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import { getHeightWidth } from "../utils/utility";
import { colors,fontSize,fontWeight,fonts } from "../utils/theme";
import { widthPercentageToDP } from '../utils/ResponsiveScreen';
import { Image } from 'react-native-svg';

const CustomButton = ({text,onPress,marginTop,marginBottom,labelStyle,minWidth, isLoaderVisible = false}) => {
  return (
    <View style = {{marginTop : marginTop != undefined ? marginTop : 0, marginBottom : marginBottom != undefined ? marginBottom : 0}}>
    
      <TouchableOpacity style={[styles.submitButton,{minWidth : minWidth != undefined && minWidth}]} onPress={onPress} disabled={isLoaderVisible}>
          
          {
            isLoaderVisible ? 
            <ActivityIndicator size={'small'} color={colors.color_white}/>    
            :
            <Text style={labelStyle != undefined ? labelStyle : styles.btnText}>{text}</Text>
          }
          

      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  submitButton: {
    // flexDirection : 'row',
    backgroundColor: colors.dark_blue,
    height: getHeightWidth(true,50),
    // marginTop: getHeightWidth(true,20),
    borderRadius : getHeightWidth(false, 4),
    alignItems: 'center',
    justifyContent: 'center',
    // minWidth : widthPercentageToDP(40)
  },
  btnText:{
    color: colors.color_white,
    fontSize: fontSize.px_18,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    textAlign: 'center'
   },
});

export default CustomButton