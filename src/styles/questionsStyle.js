import { StyleSheet } from "react-native";
import { colors, fontSize, fontWeight, fonts } from "../utils/theme";
import { getHeightWidth } from "../utils/utility";
import { heightPercentageToDP, widthPercentageToDP } from "../utils/ResponsiveScreen";

const styles = StyleSheet.create({

    questionViewStyle: {
        backgroundColor: colors.color_white,
        marginBottom: getHeightWidth(true, 10),
        // padding : getHeightWidth(true, 5),
        borderRadius: getHeightWidth(false, 4),
        borderColor: colors.dark_blue,
        borderLeftWidth: widthPercentageToDP(0.5),
        padding: getHeightWidth(true, 10),
        // paddingBottom: getHeightWidth(true, 10),
    },

    questionTextStyle: {
        fontSize: fontSize.px_15,
        color: colors.color_blue_dialog_main_lable,
        fontWeight: fontWeight.weight_500,
        fontFamily: fonts.Regular,
        // padding : getHeightWidth(true, 10),
    },

    btnBeginViewStyle: {
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        backgroundColor: colors.dark_blue,
        width: getHeightWidth(false, 200),
        paddingVertical: getHeightWidth(true, 10),
        borderRadius: getHeightWidth(true, 4),
        marginBottom: getHeightWidth(true, 10),
    },
    lblBeginTextStyle: {
        color: colors.color_white,
        fontFamily: fonts.Regular,
        fontSize: fontSize.px_14,
        fontWeight: fontWeight.weight_500,        
    },
    searchContainerStyle: {
        borderRadius: heightPercentageToDP(8) / 2,
        alignItems: 'flex-end',
        justifyContent: 'center',
        backgroundColor:'red'
    },
    lblSearchStyle: {
        height: getHeightWidth(true, 50),
        backgroundColor: colors.color_white,
        borderRadius: getHeightWidth(false, 4),
        borderColor: colors.light_white_font_color,
        borderStyle: 'solid',
        borderWidth: 1,
        fontFamily: fonts.Regular,
        // marginTop: getHeightWidth(true, 12),
        fontSize: fontSize.px_18,
        paddingHorizontal: getHeightWidth(false, 15),
    },

    resumeViewStyle: {
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        marginTop: getHeightWidth(true, 10),
        marginBottom: getHeightWidth(true, 20),
        paddingVertical: getHeightWidth(true, 5),
        paddingHorizontal: getHeightWidth(false, 10),
        backgroundColor: colors.purple_line,
        borderRadius: 5,
        borderWidth: 0.5,
        borderColor: colors.dark_blue
    },
    resumeDescTextStyle: {
        marginRight: getHeightWidth(false, 5)
    },
    resumeBtnViewStyle: {
        backgroundColor: colors.dark_blue,
        paddingHorizontal: getHeightWidth(false, 10),
        paddingVertical: getHeightWidth(true, 5),
        borderRadius: 5,
    },
    resumeBtnTextStyle: {
        color: colors.color_white,
        fontWeight: fontWeight.weight_500,
        textAlign : 'center'
    },
    speakerIcon: {
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        right: getHeightWidth(false, 0),
        top: getHeightWidth(true, -10),
        width: getHeightWidth(false, 30),
        height: getHeightWidth(false, 30),
        backgroundColor:'white',
        borderRadius: getHeightWidth(false, 100),
        padding: getHeightWidth(false, 2),
        zIndex: 1000,
        shadowColor: colors.color_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    speakerImage: {
        width: getHeightWidth(false, 20),
        height: getHeightWidth(false, 20),
    },

});

export default styles;