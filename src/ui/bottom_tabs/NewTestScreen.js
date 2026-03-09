import {
  View,
  Text,
  FlatList,
  ScrollView,
  SafeAreaView,
  Image,
  Touchable,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import styles from "../../styles/newTestStyle";
import imagePath from '../../utils/imagePath';
import {commonString} from '../../utils/commonStrings';
import {colors} from '../../utils/theme';

const NewTestScreen = ({navigation}) => {
  const categories = [
    {id: '1', key: 'Cardio-vascular', image: imagePath.img_heart},
    {id: '2', key: 'Dentistry', image: imagePath.img_dentistri},
    {id: '3', key: 'Dermatology', image: imagePath.img_dermatology},
    {id: '4', key: 'Anatomy', image: imagePath.img_anatomy},
    {id: '5', key: 'Bio-chemistry', image: imagePath.img_bio_chemestry},
    {id: '6', key: 'ECG', image: imagePath.img_ecg},
    {id: '7', key: 'ENT', image: imagePath.img_ent},
    {id: '8', key: 'Embryology', image: imagePath.img_embriology},
    {id: '9', key: 'Endocrine', image: imagePath.img_endocrine},
    {id: '10', key: 'Gastro-intestinal', image: imagePath.img_gestro_intestinal},
    {id: '11', key: 'Histology', image: imagePath.img_histology},
    {id: '12', key: 'GeneralPathology', image: imagePath.img_general_pathology},
  ];

  function renderCategoryItem({item, index}) {
    const hasHyphen = item.key.includes('-');
    const [firstPart, secondPart] = item.key.split('-');
    return (
      <View style={styles.card_view}>
        <TouchableOpacity onPress={()=> navigation.navigate('Quiz')}>
          <View style={styles.item_image_view}>
            <Image source={item.image} style={styles.item_image} resizeMode="contain"/>
          </View>
          <View style={styles.item_image_view}>
            {hasHyphen ? (
              <Text style={styles.item_text}>
                {firstPart}- {'\n'} {secondPart}
              </Text>
            ) : (
              <Text style={styles.item_text}>{item.key}</Text>
            )}
          </View>
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <ScrollView>
    <View style={{backgroundColor: colors.light_purple}}>
      <SafeAreaView>

          <View>
            <Text style={styles.cat_label}>{commonString.categories}</Text>
          </View>
          <View style={styles.item_view}>
            <FlatList
              data={categories}
              renderItem={({item, index}) => renderCategoryItem({item, index})}
              keyExtractor={(item, index) => index.toString()}
              numColumns={3}
              horizontal={false}
            />
          </View>
      </SafeAreaView>
    </View>
    </ScrollView>
  );
};

export default NewTestScreen;
