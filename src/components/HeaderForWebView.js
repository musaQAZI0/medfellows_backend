import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {getHeightWidth} from '../utils/utility';
import {colors, fontSize, fonts} from '../utils/theme';
import imagePath from '../utils/imagePath';
const HeaderForWebView = ({heading, onBack}) => {
  return (
    <View>
      <View style={styles.top_view}>
        <View style={styles.row}>
          <TouchableOpacity onPress={onBack}>
            <Image style={styles.image_back} source={imagePath.ic_back_arrow_white} />
          </TouchableOpacity>
          <View style={styles.textContainer}>
            <Text style={styles.cat_label}>{heading}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  top_view: {
    height: getHeightWidth(true, 50),
    backgroundColor: colors.dark_blue,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image_back: {
    height: getHeightWidth(true, 16),
    width: getHeightWidth(false, 18),
    resizeMode: 'contain',
    marginLeft: getHeightWidth(false, 20)
  },
  cat_label: {
    fontFamily: fonts.Bold,
    fontSize: fontSize.px_20,
    color: colors.color_white,
  },
});

export default HeaderForWebView;
