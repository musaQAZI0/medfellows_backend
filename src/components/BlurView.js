import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Defs, Filter, FeGaussianBlur, Rect } from 'react-native-svg';

const BlurView = ({ height = 100, width = 100 }) => {
  return (
    <View style={[styles.container, { height, width }]}>
      <Svg height={height} width={width} style={{ position: 'absolute' }}>
        <Defs>
          <Filter id="blurFilter" x="0" y="0">
            <FeGaussianBlur in="SourceGraphic" stdDeviation="10" />
          </Filter>
        </Defs>
        <Rect width="100%" height="100%" fill="rgba(255,255,255,0)" filter="url(#blurFilter)" />
      </Svg>
      {/* Your other UI components go here */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
});

export default BlurView;
