import {
  View,
  Text,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import { colors, fontSize, fonts } from '../../utils/theme';
import commonStyle from '../../styles/commonStyles';
import { STRINGS } from '../../utils/strings'; //

const CategoriesScreen = () => {
  return (
    <View style={commonStyle.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
          {/* Użycie dynamicznego stringa */}
          <Text style={{
            fontFamily: fonts.Bold,
            color: colors.color_black,
            fontSize: fontSize.px_20
          }}>
            {STRINGS.COMING_SOON}
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default CategoriesScreen;