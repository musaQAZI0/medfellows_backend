import { StyleSheet } from "react-native";
import { getHeightWidth } from "../utils/utility";
import { colors, fonts, fontSize, fontWeight } from "../utils/theme";
import { heightPercentageToDP as hp, widthPercentageToDP as wp} from "../utils/ResponsiveScreen";


const styles = StyleSheet.create({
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
    questionViewStyle: {
        backgroundColor: colors.color_white,
        marginBottom: getHeightWidth(true, 10),
        // padding : getHeightWidth(true, 5),
        borderRadius: getHeightWidth(false, 4),
        borderColor: colors.dark_blue,
        borderLeftWidth: wp(0.5),
        padding: getHeightWidth(true, 10),
        // paddingBottom: getHeightWidth(true, 10),
    },
    questionTextStyle: {
        fontSize: fontSize.px_16,
        color: colors.color_blue_dialog_main_lable,
        fontWeight: fontWeight.weight_500,
        fontFamily: fonts.Regular,
        // padding : getHeightWidth(true, 10),
    },
})

export default styles;