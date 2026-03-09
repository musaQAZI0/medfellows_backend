import {View, Text, Image, Modal, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {colors, fontSize, fontWeight, fonts} from '../utils/theme';
import {commonString} from '../utils/commonStrings';
import imagePath from '../utils/imagePath';
import CustomButton from './CustomButton';
import { getDescByMonth, getDescByMonthCart, getHeightWidth } from "../utils/utility";
import commonStyle from "../styles/commonStyles"
import { getStringMessage } from "../utils/utility";
import { currencySign } from '../utils/constants';

const DialogMembership = ({item, isVisible, onClose, onTapPurchaseAgain}) => {
  if (!item || typeof item !== 'object') {
    return null;
  }
  return (
    <Modal transparent animationType="slide" visible={isVisible} >
      <TouchableOpacity 
        style={styles.dialog_container}
        onPress={() => onClose(true)}
      >
        <View style={styles.dialog_card}>
          <Image
            source={imagePath.img_dialog}
            style={styles.image_dialog_opener}
            resizeMode='contain'
          />
          
          <View style={commonStyle.marginHorizontal}>
            <Text style={styles.text_membership_status_dialog}>
            {item.status == '0' ? getStringMessage('lblPending') : item.status == '1' ? getStringMessage('lblActive')  : getStringMessage('lblExpired')}
            </Text>
            <View style={styles.row_date_time}>
              <Text style={styles.text_subscription_duration}>
              {`${getStringMessage('lblValidity')} : ${getDescByMonthCart(item.plan_month)}`}
              </Text>
              <Text style={styles.text_membership_amount}>{`${currencySign.PLN}${item.planpackage.packagePrice}`}</Text>
            </View>
            <Text style={[styles.text_subscripion_category, {marginTop: 5}]}>
              {`${getStringMessage('lbl_header_categories')}${' - '}${item.category.levelName}`}
            </Text>
            <Text style={[styles.text_subscripion_subject, {marginTop: 5}]}>
              {`${getStringMessage('lblSubject')}${' - '}${item.subject.subjectName}`}
            </Text>
          </View>

          <View style={styles.horizontal_divider} />

          <View style={commonStyle.marginHorizontal}>
            <Text style={styles.text_transaction_info}>
              {getStringMessage('lbl_transaction_info')}
            </Text>
            <View
              style={[
                styles.row_date_time,
                {marginTop: getHeightWidth(true, 10)},
              ]}>
              <Text style={styles.text_transaction_details}>
                {getStringMessage('lbl_transaction_id')}
              </Text>
              <Text style={styles.text_transaction_details}>
                {item.transaction_id}
              </Text>
            </View>

            {/* <View
              style={[
                styles.row_date_time,
                {marginTop: getHeightWidth(true, 5)},
              ]}>
              <Text style={styles.text_transaction_details}>
                {getStringMessage('lbl_name')}
              </Text>
              <Text style={styles.text_transaction_details}>{item.customer.name}</Text>
            </View> */}

            {/* <View
              style={[
                styles.row_date_time,
                {marginTop: getHeightWidth(true, 8)},
              ]}>
              <Text style={styles.text_transaction_details}>
                {getStringMessage('lbl_card_number')}
              </Text>
              <Text style={styles.text_transaction_details}>
                5145 2587 6521 6655
              </Text>
            </View> */}
          </View>
          <View style={styles.horizontal_divider} />

          <View style={commonStyle.marginHorizontal}>
            <CustomButton
              text={getStringMessage('lbl_purchase_again')}
              marginTop={getHeightWidth(true, 20)}
              marginBottom={getHeightWidth(true, 23)}
              onPress={() => onTapPurchaseAgain(item)}
            />
          </View>
          
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  dialog_container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  dialog_card: {
    backgroundColor: colors.color_white,
    // height: getHeightWidth(true, 320),
    width: getHeightWidth(false, 390),
  },
  image_dialog_opener: {
    width: getHeightWidth(false, 90),
    height: getHeightWidth(true, 22),
    marginTop: getHeightWidth(true, 9),
    alignSelf : 'center'
  },
  text_membership_status_dialog: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    color: colors.color_blue_dialog_main_lable,
    marginTop: getHeightWidth(true, 5),
  },
  row_date_time: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text_subscription_duration: {
    fontFamily: fonts.Semi_Bold,
    fontSize: fontSize.px_14,
    color: colors.dark_blue,
    marginTop: getHeightWidth(true, 5),
  },
  text_membership_amount: {
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_600,
    fontSize: fontSize.px_18,
    color: colors.color_blue_dialog_main_lable,
    // marginRight: getHeightWidth(false, 15),
  },
  text_subscripion_category: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_14,
    fontWeight : fontWeight.weight_500,
    color: colors.color_black,
    marginTop: getHeightWidth(true, 5),
  },
  text_subscripion_subject: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    fontWeight : fontWeight.weight_500,
    color: colors.light_black,
    marginTop: getHeightWidth(true, 5),
  },
  horizontal_divider: {
    height: 1,
    backgroundColor: colors.light_white_font_color,
    marginTop: getHeightWidth(true, 20),
  },
  text_transaction_info: {
    fontFamily: fonts.Regular,
    fontWeight : fontWeight.weight_500,
    fontSize: fontSize.px_16,
    color: colors.light_black,
    marginTop: getHeightWidth(true, 15),
  },
  text_transaction_details: {
    fontFamily: fonts.Regular,
    fontSize: fontSize.px_12,
    fontWeight : fontWeight.weight_500,
    color: colors.light_gray_category,
  },
});

export default DialogMembership;
