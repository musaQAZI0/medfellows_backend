import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Image,
  Modal,
  StyleSheet,
} from 'react-native';
import React, { useEffect } from 'react';
import {getHeightWidth, printLog} from '../utils/utility';
import {colors, fontSize, fonts} from '../utils/theme';
import imagePath from '../utils/imagePath';
import {commonString} from '../utils/commonStrings';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from '../utils/ResponsiveScreen';

const DialogBannerPopup = ({banners, onPress, isVisible, onClose}) => {
  const banner = banners.length > 0 ? banners[0] : null;

  useEffect(() => {
    printLog("Renders =====:")
  },[banners])

  return (
    <Modal 
      transparent={true}
      animationType="slide" 
      visible={isVisible}
    >
      <View style={styles.dialog_container}>
        <TouchableOpacity
          onPress={() => {
            if (banner.bannerUrl != null) {
              onPress();
            }
          }}>
          {/* <ImageBackground
            source={{uri: banner?.banner_image_url}}
            resizeMode="cover"
            style={[styles.welcome_image]}>
           
            <View style={styles.view_dialog_footer}>
              <Text style={styles.text_medfellows}>{banner?.bannerTitle}</Text>
              <Text style={styles.text_introduce}>
                {commonString.lable_introduce}
              </Text>
            </View>
          </ImageBackground> */}
          <Image
            style={styles.welcome_image}
            source={{uri: banner?.banner_image_url}}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={styles.welcome_view}
            activeOpacity={0.9}
            onPress={onClose}>
            <Image source={imagePath.ic_close} style={styles.image_close} />
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  dialog_container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    // backgroundColor: 'red',
  },
  welcome_image: {
    height: getHeightWidth(true, 340),
    width: getHeightWidth(false, 340),
    borderRadius: getHeightWidth(false, 14),
    borderColor: colors.color_white,
    borderWidth: 1,
    overflow: 'hidden',
  },
  welcome_view: {
    height: getHeightWidth(true, 30),
    width: getHeightWidth(true, 30),
    backgroundColor: 'white',
    position: 'absolute',
    right: widthPercentageToDP(-3),
    top: heightPercentageToDP(-1.5),
    borderRadius: getHeightWidth(true, 30) / 2,
    borderColor: '#00000050',
    borderWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image_close_view: {
    height: getHeightWidth(true, 30),
    width: getHeightWidth(false, 30),
    borderRadius: getHeightWidth(false, 20),
    // zIndex: 1,
    backgroundColor: colors.color_white,
    top: getHeightWidth(true, -10),
    left: getHeightWidth(true, 15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  image_close: {
    height: getHeightWidth(true, 16),
    width: getHeightWidth(false, 16),
    resizeMode: 'contain',
  },
  view_dialog_footer: {
    justifyContent: 'flex-end',
    flex: 1,
    marginBottom: getHeightWidth(true, 10),
  },
  text_medfellows: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_20,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
  },
  text_introduce: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_16,
    color: colors.color_blue_dialog_main_lable,
    textAlign: 'center',
  },
  dialog_image_view: {
    height: getHeightWidth(true, 340),
    width: getHeightWidth(false, 340),
    borderRadius: getHeightWidth(false, 14),
    borderColor: colors.color_white,
    borderWidth: 1,
  },
});

export default DialogBannerPopup;
