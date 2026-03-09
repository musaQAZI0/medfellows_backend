import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import styles from '../../styles/paymentDoneStyle';
import {getHeightWidth, getStringMessage} from '../../utils/utility';
import imagePath from '../../utils/imagePath';
import {commonString} from '../../utils/commonStrings';
import commonStyle from '../../styles/commonStyles';
import {colors} from '../../utils/theme';
import { STACK } from '../../utils/constants';

const PaymentDoneScreen = ({navigation}) => {
  return (
    <View style={[commonStyle.container, {backgroundColor: colors.dark_blue}]}>
      <View style={styles.align_justify_center}>
        <Image
          style={styles.image_payment_done}
          source={imagePath.img_payment_done}
        />
        <Text style={styles.text_thank_you}>{commonString.thank_you}</Text>
        <Text style={styles.text_purchase_complete}>
          {commonString.purchase_complete}
        </Text>
        <View style={styles.row}>
          <Text
            style={[
              styles.text_purchase_complete,
              {marginTop: getHeightWidth(true, 10)},
            ]}>
            {commonString.transaction_id}
          </Text>
          <Text
            style={[
              styles.text_purchase_complete,
              {marginTop: getHeightWidth(true, 10)},
            ]}>
            TTCNI0220008
          </Text>
        </View>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => navigation.navigate(STACK.BOTTOM_TAB)}>
          <Text style={styles.btnText}>{getStringMessage('lblBackToHome')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PaymentDoneScreen;
