import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {getHeightWidth} from '../utils/utility';
import {colors, fontSize, fonts} from '../utils/theme';

const propStyle = (percent, base_degrees) => {
  const rotateBy = base_degrees + percent * 3.6;
  return {
    transform: [{rotateZ: `${rotateBy}deg`}],
  };
};

renderThirdLayer = percent => {
  if (percent > 80) {
    return (
      <View
        style={[
          styles.secondProgressLayer,
          propStyle(percent - 50, 45),
        ]}></View>
    );
  } else {
    return <View style={styles.offsetLayer}></View>;
  }
};

const CirclularTimer = ({percent}) => {
  let firstProgressLayerStyle;
  if (percent > 50) {
    firstProgressLayerStyle = propStyle(50, -135);
    console.log('percent:', percent);
    console.log('firstProgressLayerStyle:', firstProgressLayerStyle);
  } else {
    firstProgressLayerStyle = propStyle(percent, -100);
    console.log('percent:', percent);
    console.log('firstProgressLayerStyle:', firstProgressLayerStyle);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text_timer}>01:47</Text>
      <View style={[styles.firstProgressLayer, firstProgressLayerStyle]}></View>
      {renderThirdLayer(percent)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: getHeightWidth(false, 92),
    height: getHeightWidth(true, 92),
    borderWidth: getHeightWidth(false, 2),
    borderRadius: getHeightWidth(false, 100),
    borderColor: colors.color_white,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.color_white,
    marginBottom: 10,
  },
  firstProgressLayer: {
    width: getHeightWidth(false, 92),
    height: getHeightWidth(true, 92),
    borderWidth: getHeightWidth(false, 2),
    borderRadius: getHeightWidth(false, 100),
    position: 'absolute',
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: colors.color_black,
    borderTopColor: colors.color_light_green,
    transform: [{rotateZ: '-135deg'}],
  },
  secondProgressLayer: {
    width: getHeightWidth(false, 92),
    height: getHeightWidth(true, 92),
    position: 'absolute',
    borderWidth: getHeightWidth(false, 2),
    borderRadius: getHeightWidth(false, 100),
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: colors.color_light_green,
    borderTopColor: colors.color_light_green,
    transform: [{rotateZ: '45deg'}],
  },
  offsetLayer: {
    width: getHeightWidth(false, 92),
    height: getHeightWidth(true, 92),
    position: 'absolute',
    borderWidth: 20,
    borderRadius: getHeightWidth(false, 100),
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: colors.color_white,
    borderTopColor: colors.color_white,
    transform: [{rotateZ: '-135deg'}],
  },
  text_timer: {
    fontFamily: fonts.Semi_Bold,
    color: colors.color_parrot_green,
    fontSize: fontSize.px_20,
    textAlign: 'center',
  },
});

export default CirclularTimer;
