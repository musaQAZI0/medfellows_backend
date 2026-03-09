import { StyleSheet } from "react-native";
import { colors, fontSize, fonts } from "../utils/theme";
import { getHeightWidth } from "../utils/utility";
const styles = StyleSheet.create({
  container : {
    flex:1,
  },
  marginHorizontal : {
    marginHorizontal : getHeightWidth(false,20)
  },
  loader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty_view: {
    alignItems: 'center', 
    justifyContent: 'center', 
    flex: 1
  },
  text_empty_view: {
    color: colors.color_gray_placeholder,
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_22,
  },
  shadowRound : {
    shadowOffset: {
      width: 0,
      height: 3
    },
    shadowRadius: 2,
    shadowOpacity: 1.0,
    elevation : 3,
    shadowColor: '#000000',
  },
  shadowSquare : {
    shadowOffset: {
      width: 1,
      height: 1
    },
    shadowRadius: 1,
    shadowOpacity: 1.0,
    elevation : 5,
    shadowColor: '#000000',
  },
})

export default styles