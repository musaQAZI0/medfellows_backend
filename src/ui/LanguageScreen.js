//import React, { useState } from 'react';
//import {
//  View,
//  Text,
//  Image,
//  TouchableOpacity,
//  StyleSheet,
//  TextInput,
//  FlatList,
//} from 'react-native';
//import {
//  widthPercentageToDP as wp,
//  heightPercentageToDP as hp,
//} from 'react-native-responsive-screen';
//import CountryFlag from "react-native-country-flag";
//import { useTranslation } from 'react-i18next'; // Added for i18n support
//import { STACK } from '../utils/constants';
//
//const languagesData = [
//  { id: '1', title: 'English', subtitle: 'English', code: 'US', langCode: 'en' },
//  { id: '2', title: 'Française', subtitle: 'French', code: 'FR', langCode: 'fr' },
//  { id: '3', title: 'Español', subtitle: 'Spanish', code: 'ES', langCode: 'es' },
//  { id: '4', title: 'عربي', subtitle: 'Arabic', code: 'SA', langCode: 'ar' },
//  { id: '5', title: 'Русский', subtitle: 'Russian', code: 'RU', langCode: 'ru' },
//  { id: '6', title: 'Português', subtitle: 'Portuguese', code: 'PT', langCode: 'pt' },
//  { id: '7', title: 'Deutsch', subtitle: 'German', code: 'DE', langCode: 'de' },
//  { id: '8', title: 'Italiano', subtitle: 'Italian', code: 'IT', langCode: 'it' },
//];
//
//const LanguageSelectScreen = ({ navigation }) => {
//  const { t, i18n } = useTranslation(); // Hook to access translations and changeLanguage
//  const [selectedId, setSelectedId] = useState('1');
//  const [selectedLangCode, setSelectedLangCode] = useState('en');
//  const [searchQuery, setSearchQuery] = useState('');
//
//  const filteredLanguages = languagesData.filter(lang =>
//    lang.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//    lang.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
//  );
//
//  const handleSelect = (item) => {
//    setSelectedId(item.id);
//    setSelectedLangCode(item.langCode);
//  };
//
//  const handleContinue = () => {
//    // This physically changes the app language before moving forward
//    i18n.changeLanguage(selectedLangCode);
//    navigation.navigate(STACK.ONBOARDING);
//  };
//
//  const renderItem = ({ item }) => {
//    const isSelected = item.id === selectedId;
//
//    return (
//      <TouchableOpacity
//        style={[
//          styles.languageCard,
//          isSelected && styles.selectedCard,
//        ]}
//        onPress={() => handleSelect(item)}
//        activeOpacity={0.7}
//      >
//        {/* Sharp Square Flag Container */}
//        <View style={styles.squareFlagWrapper}>
//          <CountryFlag
//            isoCode={item.code}
//            size={25}
//            style={styles.flagStyle}
//          />
//        </View>
//
//        <View style={styles.languageText}>
//          <Text style={[styles.languageTitle, isSelected && styles.selectedText]}>
//            {item.title}
//          </Text>
//          {/* Using t() to translate the subtitle name based on active language */}
//          <Text style={styles.languageSub}>{t(item.title)}</Text>
//        </View>
//
//        <View style={[styles.radioCircle, isSelected && styles.radioSelected]}>
//            {isSelected && <View style={styles.radioInner} />}
//        </View>
//      </TouchableOpacity>
//    );
//  };
//
//  return (
//    <View style={styles.container}>
//
//      <View style={styles.topIconWrapper}>
//        <Image
//          source={require('../assets/language-vectors/language_icon.png')}
//          style={styles.topIcon}
//          resizeMode="contain"
//        />
//      </View>
//
//      <Text style={styles.title}>{t('select_language')}</Text>
//
//      <Text style={styles.subtitle}>{t('choose_preferred')}</Text>
//
//      <View style={styles.searchContainer}>
//        <Image
//          source={require('../assets/language-vectors/search_icon.png')}
//          style={styles.searchIcon}
//        />
//        <TextInput
//          placeholder={t('search_placeholder')}
//          placeholderTextColor="#9A9A9A"
//          style={styles.searchInput}
//          value={searchQuery}
//          onChangeText={setSearchQuery}
//        />
//      </View>
//
//      <View style={styles.listWrapper}>
//        <FlatList
//          data={filteredLanguages}
//          keyExtractor={(item) => item.id}
//          renderItem={renderItem}
//          showsVerticalScrollIndicator={false}
//          contentContainerStyle={styles.listContent}
//        />
//      </View>
//
//      <TouchableOpacity
//        style={styles.continueBtn}
//        onPress={handleContinue}
//      >
//        <Text style={styles.continueText}>{t('continue')}</Text>
//      </TouchableOpacity>
//
//    </View>
//  );
//};
//
//const styles = StyleSheet.create({
//  container: {
//    flex: 1,
//    backgroundColor: '#FFFFFF',
//    paddingHorizontal: wp('5%'),
//    paddingTop: hp('5%'),
//  },
//
//  topIconWrapper: {
//    alignItems: 'center',
//    marginBottom: hp('2%'),
//  },
//
//  topIcon: {
//    width: wp('14%'),
//    height: wp('14%'),
//  },
//
//  title: {
//    textAlign: 'center',
//    fontSize: hp('2.8%'),
//    fontWeight: '700',
//    color: '#111827',
//  },
//
//  subtitle: {
//    textAlign: 'center',
//    fontSize: hp('1.8%'),
//    color: '#6B7280',
//    marginTop: hp('1%'),
//    marginBottom: hp('3%'),
//  },
//
//  searchContainer: {
//    flexDirection: 'row',
//    alignItems: 'center',
//    backgroundColor: '#F9FAFB',
//    borderRadius: wp('3%'),
//    paddingHorizontal: wp('4%'),
//    height: hp('6%'),
//    marginBottom: hp('2%'),
//    borderWidth: 1,
//    borderColor: '#F3F4F6',
//  },
//
//  searchIcon: {
//    width: wp('4.5%'),
//    height: wp('4.5%'),
//    tintColor: '#9CA3AF',
//    marginRight: wp('3%'),
//  },
//
//  searchInput: {
//    flex: 1,
//    fontSize: hp('1.8%'),
//    color: '#111827',
//  },
//
//  listWrapper: {
//    flex: 1,
//    marginBottom: hp('1%'),
//  },
//
//  listContent: {
//    paddingBottom: hp('2%'),
//  },
//
//  languageCard: {
//    flexDirection: 'row',
//    alignItems: 'center',
//    backgroundColor: '#FFFFFF',
//    borderRadius: wp('4%'),
//    padding: wp('4%'),
//    marginBottom: hp('1.5%'),
//    borderWidth: 1,
//    borderColor: '#E5E7EB',
//  },
//
//  selectedCard: {
//    borderColor: '#5A63AB',
//    backgroundColor: '#F5F6FF',
//  },
//
//  squareFlagWrapper: {
//    width: wp('10%'),
//    height: wp('10%'),
//    borderRadius: 0,
//    overflow: 'hidden',
//    justifyContent: 'center',
//    alignItems: 'center',
//    backgroundColor: '#F3F4F6',
//    marginRight: wp('4%'),
//  },
//
//  flagStyle: {
//    width: '140%',
//    height: '100%',
//    borderRadius: 0,
//  },
//
//  languageText: {
//    flex: 1,
//  },
//
//  languageTitle: {
//    fontSize: hp('2.1%'),
//    fontWeight: '600',
//    color: '#1F2937',
//    textAlign: 'left',
//  },
//
//  selectedText: {
//      color: '#5A63AB',
//  },
//
//  languageSub: {
//    fontSize: hp('1.7%'),
//    color: '#6B7280',
//    marginTop: hp('0.2%'),
//    textAlign: 'left',
//  },
//
//  radioCircle: {
//    height: wp('5%'),
//    width: wp('5%'),
//    borderRadius: wp('2.5%'),
//    borderWidth: 2,
//    borderColor: '#D1D5DB',
//    alignItems: 'center',
//    justifyContent: 'center',
//  },
//
//  radioSelected: {
//    borderColor: '#5A63AB',
//  },
//
//  radioInner: {
//    height: wp('2.5%'),
//    width: wp('2.5%'),
//    borderRadius: wp('1.25%'),
//    backgroundColor: '#5A63AB',
//  },
//
//  continueBtn: {
//    height: hp('6.5%'),
//    backgroundColor: '#5A63AB',
//    borderRadius: wp('3%'),
//    justifyContent: 'center',
//    alignItems: 'center',
//    marginBottom: hp('3%'),
//    elevation: 3,
//    shadowColor: '#000',
//    shadowOffset: { width: 0, height: 2 },
//    shadowOpacity: 0.15,
//    shadowRadius: 4,
//  },
//
//  continueText: {
//    color: '#FFFFFF',
//    fontSize: hp('2.2%'),
//    fontWeight: '600',
//  },
//});
//
//export default LanguageSelectScreen;