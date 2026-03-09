import React, { useEffect, useState } from "react";
import { TouchableOpacity } from "react-native";
import CirclularProgressbar from "../../components/CirclularProgressbar";
import { heightPercentageToDP } from "../../utils/ResponsiveScreen";
import { colors, fontWeight, fonts } from "../../utils/theme";
import { printLog } from "../../utils/utility";

const LoaderTimer = () => {

    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {

        printLog("Timer :", timeLeft)

    },[timeLeft])

    useEffect(() => {

        printLog("Timer Callllll")

        const timer = setInterval(() => {

          setTimeLeft(prevTimeLeft => {
            // printLog("Timer :", prevTimeLeft)
            if (prevTimeLeft <= 0) {
              clearInterval(timer);
            //   moveToResultScreen();
              return 0;
            } 
            printLog("Timer Call")
            return prevTimeLeft - 1;
          });
        }, 100);
    
        // return () => clearInterval(timer);
      }, []);

    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = time % 60;
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    return (
        <TouchableOpacity style={{zIndex:1}}>
            {/* <View style={[styles.view_timer_circle,{backgroundColor:'red'}]}>
            <View style={styles.style_align_justify_center}>
                <Text>{formatTime(timeLeft)}</Text>
            </View>
            </View> */}
            <CirclularProgressbar 
                radius={heightPercentageToDP(7)} 
                progress={50} 
                strokeColor={'red'} 
                strokeWidth={1} 
                backgroundColor={colors.color_white} 
                text={formatTime(timeLeft)} 
                textColor={"#459C8B"} 
                textSize={5} 
                fontFamily={fonts.Regular} 
                fontWeight={fontWeight.weight_600}
            />
        </TouchableOpacity>
    );
}

export default LoaderTimer;