import React, { useEffect, useState } from "react";
import { Image, Modal, StyleSheet, TouchableOpacity, View,Text } from "react-native";
import imagePath from "../utils/imagePath";
import { colors, fonts, fontSize } from "../utils/theme";
import { heightPercentageToDP, widthPercentageToDP } from "../utils/ResponsiveScreen";
import { getHeightWidth, getStringMessage, printLog } from "../utils/utility";

const LongPressGraphics = ({isVisible, positions, submitActionButton}) => {

    const [imagePositions, setImagePositions] = useState(null);

    useEffect(() => {
        if(positions != null){
            printLog("positionsInComponent--->",positions,true)
        }
    },[positions])

    // printLog("imagePositions : ", imagePositions, true)

    return (
        <Modal visible={isVisible} transparent={true}  animationType="fade">
            
            <TouchableOpacity style={[styles.container]} onPress={() => submitActionButton()}>
               {
               positions != null &&  
               <View 
                    style={{position : 'absolute', top: positions.top, // Adjust offset above
                        left: positions.left,
                        width: positions.width,
                        height: positions.height,
                        alignItems : 'center',
                        // justifyContent : 'center'
                }}>
                    <Image
                        source={imagePath.longPress}
                        style={{width: positions.width, height: positions.height}}
                        resizeMode="contain"
                    />
                    <Text style = {styles.textStyle}>{getStringMessage('lbl_longPress')}</Text>
                </View>
                }
            </TouchableOpacity>
            
            
        </Modal>
    );
}

const styles = StyleSheet.create({
    container : {
        flex : 1,
        // backgroundColor: 'transparent',
        justifyContent : 'center',
        alignItems : 'center',
        backgroundColor: colors.color_black.concat(99),
    },
    textStyle : {
        color : colors.color_white, 
        fontSize : fontSize.px_16, 
        fontFamily : fonts.Medium,
    }
})

export default LongPressGraphics;