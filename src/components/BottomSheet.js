import {View, Text, Modal, TouchableOpacity, StyleSheet, Image} from 'react-native';
import React from 'react';
import {colors, fontSize, fonts} from '../utils/theme';
import {getHeightWidth, getStringMessage} from '../utils/utility';
import CustomButton from './CustomButton';
import imagePath from "../utils/imagePath";

const BottomSheet = ({isVisible, onClose, onGallery, onCamera}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.bottomSheet}>
        <View style = {styles.row}>
            <View style = {styles.column}>
              <TouchableOpacity onPress={onCamera}>
              <Image source={imagePath.ic_camera} style = {styles.image}/>
              <Text style = {styles.text}>{getStringMessage('lbl_camera')}</Text>
              </TouchableOpacity>
            </View>

            <View style = {styles.column}>
              <TouchableOpacity onPress={onGallery}>
              <Image source={imagePath.ic_gallery} style = {styles.image}/>
              <Text style = {styles.text}>{getStringMessage('lbl_gallery')}</Text>
              </TouchableOpacity>
            </View>

            
          </View>
          <CustomButton
            text={getStringMessage('lbl_cancel')}
            onPress={onClose}
            marginTop={getHeightWidth(true, 20)}
          />

        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomSheet: {
    backgroundColor: colors.color_white,
    borderTopLeftRadius: getHeightWidth(false, 20),
    borderTopRightRadius: getHeightWidth(false, 20),
    padding: 20,
    
  },
  text: {
    fontSize: fontSize.px_14,
    color: colors.color_black,
    fontFamily: fonts.Regular,
    marginTop: getHeightWidth(true, 4)
  },
  row:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: getHeightWidth(true, 40),
    marginBottom: getHeightWidth(true, 40)
  },
  column:{
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  image:{
    height: getHeightWidth(true, 50),
    width: getHeightWidth(false, 50)
  }
});

export default BottomSheet;
