import { Dimensions, StyleSheet } from "react-native";
const {width}=Dimensions.get("window")
const descriptionStyle = StyleSheet.create({
    body: {width:width-40,alignSelf:'center'},
    table: {
        width:width-40
      },

  });

  export default descriptionStyle;
  