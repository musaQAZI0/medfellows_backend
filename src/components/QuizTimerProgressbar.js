import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, fonts } from '../utils/theme';
import { widthPercentageToDP } from '../utils/ResponsiveScreen';
import { getHeightWidth } from '../utils/utility';

const QuizTimerProgressbar = ({ radius, strokeWidth, progress, text, strokeColor, textColor, backgroundColor, textSize, fontFamily, fontWeight }) => {
  const circumference = 2 * Math.PI * radius;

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
      
        <Circle
          cx={radius}
          cy={radius}
          r={radius - strokeWidth / 2}
          fill="transparent"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={(100 - progress) / 100 * circumference}
          strokeLinecap="round"
          
        />
       
        <View style={{ alignItems: 'center', justifyContent: 'center', height: radius * 2, width: radius * 2, borderRadius: (radius * 2) / 2 }}>
          <Text
            style={{
              fontSize: textSize != undefined ? widthPercentageToDP(getHeightWidth(false, textSize)) : widthPercentageToDP(getHeightWidth(false, 8)),
              fontFamily: fontFamily == undefined ? fonts.Extra_Bold : fontFamily,
              fontWeight: fontWeight != undefined ? fontWeight : 'normal',
              textAlign: "center",
              color: textColor || colors.color_blue_dialog_main_lable
            }}
          >
            {text}
          </Text>
        </View>
      </Svg>
    </View>
  );
};

export default QuizTimerProgressbar;


// import React from 'react';
// import { View, Text } from 'react-native';
// import Svg, { Circle } from 'react-native-svg';
// import { colors, fonts } from '../utils/theme';
// import { widthPercentageToDP } from '../utils/ResponsiveScreen';
// import { getHeightWidth } from '../utils/utility';

// const QuizTimerProgressbar = ({ radius, strokeWidth, progress, text, strokeColor, textColor, backgroundColor, textSize, fontFamily, fontWeight }) => {
//   const circumference = 2 * Math.PI * radius;

//   return (
//     <View>
//       <Svg height={radius * 2} width={radius * 2}>

//         <Circle
//           cx={radius}
//           cy={radius}
//           r={radius - strokeWidth / 2}
//           fill={backgroundColor != undefined ? backgroundColor : "transparent"}
//           stroke="#e0e0e0"
//           strokeWidth={strokeWidth}
//         />
      
//         <Circle
//           cx={radius - 5 }
//           cy={radius - 5}
//           r={radius - 5 - strokeWidth / 2}
//           fill="transparent"
//           stroke={strokeColor}
//           strokeWidth={strokeWidth}
//           strokeDasharray={circumference}
//           strokeDashoffset={(100 - progress) / 100 * circumference + 20} //todo
//           strokeLinecap="round"
          
//         />
       
//         <View style={{ alignItems: 'center', justifyContent: 'center', height: radius * 2, width: radius * 2, borderRadius: (radius * 2) / 2 }}>
//           <Text
//             style={{
//               fontSize: textSize != undefined ? widthPercentageToDP(getHeightWidth(false, textSize)) : widthPercentageToDP(getHeightWidth(false, 8)),
//               fontFamily: fontFamily == undefined ? fonts.Extra_Bold : fontFamily,
//               fontWeight: fontWeight != undefined ? fontWeight : 'normal',
//               textAlign: "center",
//               color: textColor || colors.color_blue_dialog_main_lable
//             }}
//           >
//             {text}
//           </Text>
//         </View>
//       </Svg>
//     </View>
//   );
// };

// export default QuizTimerProgressbar;