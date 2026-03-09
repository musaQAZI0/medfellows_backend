import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  Animated,
  Easing,
  Image,
  StyleSheet
} from 'react-native';
import { colors } from '../utils/theme';
import imagePath from "../utils/imagePath";

const Loader = ({ isVisible }) => {
  const [rotateValueHolder] = useState(new Animated.Value(0));

  useEffect(() => {
    let animation;
    if (isVisible) {
      animation = Animated.loop(
        Animated.timing(rotateValueHolder, {
          toValue: 1,
          duration: 5000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      ).start();
    }
    return () => {
      if (animation) animation.stop();
    };
  }, [isVisible, rotateValueHolder]);

  return (
    <Modal visible={isVisible} transparent={true}>
      <View style={styles.container}>
        <Animated.Image
          source={imagePath.img_logo}
          style={{
            height: 70,
            width: 70,
            transform: [{
              rotate: rotateValueHolder.interpolate({
                inputRange: [0, 1],
                outputRange: ['0deg', '360deg'],
              })
            }]
          }}
          resizeMode={'contain'}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.color_section_card,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Loader;
