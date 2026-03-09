import { Dimensions, StyleSheet } from "react-native";
import { getHeightWidth } from "../utils/utility";
import { colors } from "../utils/theme";

const screenHeight = Dimensions.get('window').height; 
const screenWidth = Dimensions.get('window').width;
const styles = StyleSheet.create({
splash_img:{
  height: getHeightWidth(true, 145.78),
  width: getHeightWidth(false, 268.65),
},
splash_view:{
  justifyContent: 'center',
  alignItems: 'center',
  flex: 1
},
container:{
  backgroundColor: colors.light_purple,
  justifyContent: 'center',
  alignItems: 'center',
  flex: 1

}
});

export default styles;