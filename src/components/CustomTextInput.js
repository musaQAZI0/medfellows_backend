import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';
import { getHeightWidth } from '../utils/utility';
import { colors, fontSize, fonts } from '../utils/theme';
import imagePath from '../utils/imagePath';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from '../utils/ResponsiveScreen';

const CustomTextInput = ({
  defaultValue,
  placeHolder,
  label,
  value,
  setValue,
  isSecureTextEntry = false,
  keyboardType,
  autoCapitalize,
  placeHolderTextColor,
  marginTop,
  isLableVisible = true
}) => {

  const [secureTextEntry, setSecureTextEntry] = useState(isSecureTextEntry);

  const toggleSecureEntry = () => {
    setSecureTextEntry(!secureTextEntry);
  };

  return (

    <View style={{ marginTop: marginTop != undefined ? marginTop : 0 }}>
      {isLableVisible && (<Text style={styles.editTextLable}>{label}</Text>)}

      <View style={{}}>
        <TextInput
          style={styles.editText}
          placeholder={placeHolder}
          autoCapitalize={autoCapitalize != undefined ? autoCapitalize : 'none'}
          keyboardType={keyboardType != undefined ? keyboardType : 'default'}
          placeholderTextColor={placeHolderTextColor != undefined ? placeHolderTextColor : colors.color_gray_placeholder}
          // onChangeText={setEmail}
          secureTextEntry={secureTextEntry}
          value={value}
          onChangeText={text => setValue(text)}
        />
        {
          isSecureTextEntry ?
            <View style={{ justifyContent: 'center', position: 'absolute', right: wp(4), top: getHeightWidth(true, 50) / 2 }}>
              <TouchableOpacity onPress={toggleSecureEntry} style={{}}>
                {/* <Text>{secureTextEntry ? 'Show' : 'Hide'}</Text> */}
                <Image source={secureTextEntry ? imagePath.ic_eye_close : imagePath.ic_eye} style={{ height: hp(2), width: hp(2), tintColor: colors.color_black, alignSelf: 'center' }} resizeMode='contain' />
              </TouchableOpacity>
            </View>
            :
            null
        }

      </View>
    </View>

  );
};

const styles = StyleSheet.create({
  editText: {
    height: getHeightWidth(true, 50),
    backgroundColor: colors.color_white,
    borderRadius: getHeightWidth(false, 4),
    borderColor: colors.light_white_font_color,
    borderStyle: 'solid',
    borderWidth: 1,
    fontFamily: fonts.Regular,
    marginTop: getHeightWidth(true, 10),
    fontSize: fontSize.px_18,
    paddingHorizontal: getHeightWidth(false, 15),
  },
  editTextLable: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    color: colors.color_black,
  },
});

export default CustomTextInput;
