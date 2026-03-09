import {
  View,
  Text,
  SafeAreaView,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import CustomButton from '../../components/CustomButton';
import CustomTextInput from '../../components/CustomTextInput';
import Header from '../../components/Header';
import {getHeightWidth} from '../../utils/utility';
import {commonString} from '../../utils/commonStrings';
import commonStyle from '../../styles/commonStyles';
import {colors, fontSize} from '../../utils/theme';
import styles from '../../styles/paymentMethodStyle';
import imagePath from '../../utils/imagePath';
import { STACK } from '../../utils/constants';

const PaymentMethodScreen = ({navigation}) => {
  return (
    <View
      style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>
      <SafeAreaView>
        <Header
          heading={commonString.header_payment_method}
          onBack={() => navigation.goBack()}
        />
        <View>
          <View style={styles.card_view}>
            <View
              style={[
                commonStyle.marginHorizontal,
                {marginVertical: getHeightWidth(true, 20)},
              ]}>
              <Text style={styles.text_enter_payment}>
                {commonString.enter_your_payment_details}
              </Text>
              <CustomTextInput
                label={commonString.card_holder_name}
                placeHolder={commonString.card_holder_name}
                // value={password}
                // setValue={setPassword}
                marginTop={getHeightWidth(true, 15)}
              />
              <CustomTextInput
                label={commonString.card_number}
                placeHolder="5143 6789 5678"
                // value={password}
                // setValue={setPassword}
                marginTop={getHeightWidth(true, 15)}
              />
              <View style={styles.row}>
                <View>
                  <Text style={styles.editTextLable}>
                    {commonString.exp_month}
                  </Text>
                  <TouchableOpacity>
                    <View style={styles.editText}>
                      <View style={styles.row}>
                        <TextInput
                          style={{fontSize: fontSize.px_18}}
                          placeholder="12"
                          keyboardType="default"
                          placeHolderTextColor={colors.color_gray_placeholder}
                          // onChangeText={setEmail}
                          // value={value}
                        />
                        <Image
                          source={imagePath.ic_union_down}
                          style={styles.image_down_arrow}
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>

                <View>
                  <Text style={styles.editTextLable}>
                    {commonString.exp_year}
                  </Text>
                  <TouchableOpacity>
                    <View style={styles.editText}>
                      <View style={styles.row}>
                        <TextInput
                          style={{fontSize: fontSize.px_18}}
                          placeholder="2023"
                          keyboardType="default"
                          placeHolderTextColor={colors.color_gray_placeholder}
                          // onChangeText={setEmail}
                          // value={value}
                        />
                        <Image
                          source={imagePath.ic_union_down}
                          style={styles.image_down_arrow}
                        />
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>

              <CustomButton
                text={commonString.make_payment}
                marginTop={getHeightWidth(true, 20)}
                onPress={() => navigation.navigate(STACK.PAYMENT_DONE)}
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default PaymentMethodScreen;
