import React, { useState, useEffect } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { colors, fonts } from '../utils/theme';
import { widthPercentageToDP } from '../utils/ResponsiveScreen';
import { getHeightWidth } from '../utils/utility';

const CountdownProgressbar = ({ radius, strokeWidth, duration, textColor, textSize }) => {
  const circumference = 2 * Math.PI * radius;
  const [offset] = useState(new Animated.Value(circumference)); // Initialize offset to fill the progress circle completely

  useEffect(() => {
    let countdown = duration;
    const interval = setInterval(() => {
      countdown -= 1;
      if (countdown >= 0) {
        const progress = (countdown / duration) * circumference;
        Animated.timing(offset, {
          toValue: progress,
          duration: 1000,
          easing: Easing.linear,
          useNativeDriver: false,
        }).start();
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [circumference, duration, offset]);

  return (
    <View>
      <Svg height={radius * 2} width={radius * 2}>
        <Circle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          fill="transparent"
          stroke={colors.white_color}
          strokeWidth={strokeWidth}
        />
        <AnimatedCircle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          fill="transparent"
          stroke={colors.color_blue_dialog_main_lable}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
        <View style={{ position: 'absolute', top: radius - textSize / 2, left: radius - textSize / 2 }}>
          <Text
            style={{
              fontSize: textSize || 20,
              fontFamily: fonts.Extra_Bold,
              textAlign: 'center',
              color: textColor || colors.color_blue_dialog_main_lable,
            }}>
            {Math.ceil(offset._value / (circumference / duration))}
          </Text>
        </View>
      </Svg>
    </View>
  );
};

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default CountdownProgressbar;