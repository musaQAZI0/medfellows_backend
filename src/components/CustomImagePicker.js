import {View, Text, Platform} from 'react-native';
import React, { useState } from 'react';
import ImageCropPicker from 'react-native-image-crop-picker';
import { paddings } from '../utils/theme';

const pickMultipleImages = async () => {

  let imageData = null
  let tempArray = []

  await ImageCropPicker.openPicker({
    mediaType : 'photo',
    width : 200,
    height : 200,
    // cropping: true,
    multiple: true,
    // includeBase64:true
  }).then(images => {
    
    images.map(image => {

      let item = {
        height : image.height,
        mime : image.mime,
        modificationDate : image.modificationDate,
        size : image.size,
        width : image.width,
        path: Platform.OS == 'ios' ? 'file:///' + image.path : image.path,
        // base64 : image.data
        
      };
      tempArray.push(item)
    })

  }).catch(error => {

    console.log(error);
  })

  return tempArray

};

const pickSingleImage = async () => {

  let imageData = null

  await ImageCropPicker.openPicker({
    mediaType : 'photo',
    width : 300,
    height : 300,
    cropping: true,
    // includeBase64:true
  })
  .then(image => {
    
    console.log("Select Single Image ============", image)
    
    let item = {
      height : image.height,
      mime : image.mime,
      modificationDate : image.modificationDate,
      size : image.size,
      width : image.width,
      path: Platform.OS == 'ios' ? 'file:///' + image.path : image.path,
      // base64 : image.data
    };
    
    imageData = item

  }).catch(error => {
    console.log(error);
    // return null;
  })
  return imageData;
};

const captureImage = async () => {
  let imageData = null

  await ImageCropPicker.openCamera({
    mediaType : 'photo',
    width : 300,
    height : 300,
    cropping: true,
    // includeBase64:false
  }).then(image => {
    
      console.log('base64--->',JSON.stringify(image))
      let item = {
        height : image.height,
        mime : image.mime,
        modificationDate : image.modificationDate,
        size : image.size,
        width : image.width,
        path: Platform.OS == 'ios' ? 'file:///' + image.path : image.path,
        // base64 : image.data
      };
      imageData = item

  }).catch(error => {

    console.log(error);
    return null;
  })

  return imageData;
  
};

export default {pickMultipleImages, pickSingleImage, captureImage};
