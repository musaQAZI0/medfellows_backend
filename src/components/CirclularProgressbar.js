
import React, { useState, useEffect } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { colors, fonts } from '../utils/theme';
import { widthPercentageToDP } from '../utils/ResponsiveScreen';
import { getHeightWidth } from '../utils/utility';


const CirclularProgressbar = ({ radius, strokeWidth, progress, text, strokeColor, textColor,backgroundColor,textSize, fontFamily, fontWeight }) => {
  const circumference = 2 * Math.PI * radius;
  const [offset] = useState(new Animated.Value(circumference)); // Initialize offset to fill the progress circle completely

  useEffect(() => {
    if (progress === undefined || isNaN(progress)) return; // Exit early if progress is undefined or NaN
    let progressValue = Math.min(100, Math.max(0, progress)); // Ensure progress is between 0 and 100
    let offsetValue = ((100 - progressValue) / 100) * circumference;
    if (progressValue === 0) {
      offsetValue = circumference; // Set offset to full circumference when progress is 0
    }
    Animated.timing(offset, {
      toValue: offsetValue,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();
  }, [circumference, progress, offset]);

  const getColor = (index) => {
    return index < text.indexOf('/') ? textColor : colors.white_color;
  };

  return (
    <View>
      <Svg height={radius * 2} width={radius * 2}>
        <Circle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          fill={backgroundColor != undefined ? backgroundColor : "transparent"}
          stroke="#e0e0e0"
          strokeWidth={strokeWidth}
        />
        <AnimatedCircle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          fill="transparent"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
       
          <View style={{ alignItems: 'center', justifyContent: 'center', height: radius * 2, width: radius * 2, borderRadius: (radius * 2) / 2 }}>
            <Text
              style={{
                fontSize: textSize != undefined ? widthPercentageToDP(getHeightWidth(false, textSize)) : widthPercentageToDP(getHeightWidth(false, 8)),
                fontFamily: fontFamily == undefined ? fonts.Extra_Bold : fontFamily,
                fontWeight : fontWeight != undefined ? fontWeight : 'normal',
                textAlign: "center",
                color : textColor || colors.color_blue_dialog_main_lable
              }}
            >
             {text}
            </Text>
          </View>
        
      </Svg>
    </View>
  );
};

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default CirclularProgressbar;


