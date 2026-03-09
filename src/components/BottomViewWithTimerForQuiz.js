import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { getHeightWidth } from "../utils/utility"
import { colors } from "../utils/theme"
import imagePath from "../utils/imagePath"



const BottomViewWithTimerForQuiz = ({onBack, onNext}) => {
    return (
      <View style={styles.bottom_view}>
        <Image style={styles.image_bottom} source={imagePath.img_mask_view} />
        <View style={styles.overlay}>
          <View style={styles.row_timer}>
            <TouchableOpacity onPress={onBack}>
              <View style={styles.view_circle_back}>
                <View style={styles.style_align_justify_center}>
                  <Image
                    source={imagePath.ic_back}
                    style={styles.next_image}></Image>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity>
              <View style={styles.view_timer_circle}>
                <View style={styles.style_align_justify_center}>
                  <Image
                    style={styles.next_image}
                    source={imagePath.ic_home}></Image>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={onNext}>
              <View style={styles.view_circle_next}>
                <View style={styles.style_align_justify_center}>
                  <Image
                    source={imagePath.ic_next}
                    style={styles.next_image}></Image>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.view_footer}></View>
      </View>
    );

}
const styles = StyleSheet.create({
  bottom_view:{
    flexDirection: 'column',
    position: 'absolute',
    bottom: getHeightWidth(true, 0),
    width: '100%',
  },
  image_bottom: {
    width: getHeightWidth(false, 390),
    height: getHeightWidth(true, 80),
    resizeMode: 'contain',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
   
  },
  row_timer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  circle_back: {
    height: getHeightWidth(true, 72),
    width: getHeightWidth(false, 72),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 40),
    marginRight: getHeightWidth(false, 10),
  },
  style_align_justify_center: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    zIndex: 1,
  },
  next_image: {
    height: getHeightWidth(true, 16.14),
    width: getHeightWidth(false, 20.59),
    resizeMode: 'contain',
  },
  circle_next: {
    height: getHeightWidth(true, 72),
    width: getHeightWidth(false, 72),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 40),
    marginLeft: getHeightWidth(false, 10),
  },
  view_footer: {
    backgroundColor: colors.light_purple,
    height: getHeightWidth(true, 80),
  },
  view_circle_back: {
    height: getHeightWidth(true, 72),
    width: getHeightWidth(false, 72),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 40),
    marginRight: -getHeightWidth(false, 10),
  },
  view_circle_next: {
    height: getHeightWidth(true, 72),
    width: getHeightWidth(false, 72),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 40),
    marginLeft: -getHeightWidth(false, 10),
  },
  
})

export default BottomViewWithTimerForQuiz