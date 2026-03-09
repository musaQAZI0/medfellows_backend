import React from 'react';
import {StyleSheet, View, Image, TouchableOpacity, Text, Alert} from 'react-native';
import { getHeightWidth } from "../utils/utility";
import { colors, fonts, fontSize, fontWeight } from "../utils/theme";
import imagePath from "../utils/imagePath";

const Header = ({heading, isShowBackButton = false, onBack, bgColor}) => {
  return (
    <View style={[styles.row, {backgroundColor : bgColor != undefined && bgColor}]}>

      <View style={styles.textContainer}>
        <Text style={styles.cat_label}>{heading}</Text>
      </View>

      {
        isShowBackButton && 
        <TouchableOpacity onPress={onBack}
            style={styles.backImageStyle}>
          <Image style={styles.image_back} source={imagePath.ic_back} />
        </TouchableOpacity>
      }

    </View>
  );
};

const styles = StyleSheet.create({
  row:{
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical : getHeightWidth(true, 10)
    // marginTop: getHeightWidth(true, 53),
  },
  backImageStyle : {
    position : 'absolute', 
    left : getHeightWidth(false, 10), 
    height : getHeightWidth(true, 30), 
    width  : getHeightWidth(false, 30),
    alignItems : 'center',
    justifyContent : 'center'
  },
  textContainer:{
    flex: 1,  
    justifyContent: 'center',
    alignItems: 'center',
  },
  image_back:{
    height: getHeightWidth(true, 14.09),
    width: getHeightWidth(false, 16),
    resizeMode: 'contain',
  },
  cat_label: {
    // fontFamily: fonts.Bold,
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_700,
    fontSize: fontSize.px_20,
    color: colors.dark_blue,
   },
});

export default Header;
