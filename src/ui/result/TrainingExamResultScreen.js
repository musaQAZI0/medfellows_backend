

import {View, Text, Image, SafeAreaView, ImageBackground} from 'react-native';
import React, { useEffect, useState } from 'react';
import {getHeightWidth, getStringMessage, printLog} from '../../utils/utility';
import CustomButton from '../../components/CustomButton';
import {commonString} from '../../utils/commonStrings';
import commonStyle from '../../styles/commonStyles';
import styles from '../../styles/examResultStyle';
import imagePath from '../../utils/imagePath';
import {colors} from '../../utils/theme';
import CirclularProgressbar from '../../components/CirclularProgressbar';
import { heightPercentageToDP } from '../../utils/ResponsiveScreen';
import { useNavigation } from '@react-navigation/native';
import Header from '../../components/Header';
import { STACK } from '../../utils/constants';

const TrainingExamResultScreen = ({navigation, route}) => {

    const [totalQues, setTotalQues] = useState(0);
    const [totalCorrectAns, setTotalCorrectAns] = useState(0);

    useEffect(() => {
        printLog("Params : ", route.params, true)
        setTotalQues(route.params.totalQues);

        setTotalCorrectAns(route.params.totalCorrectAns);
    },[])

    return (
        <SafeAreaView style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>
        <View style = {{flex : 1}}>
  
          <Header
            heading={getStringMessage('lblExamResult')}
          />
          {/* <ImageBackground
            source={imagePath.img_top_background}
            style={styles.top_bar_image}>
            <Text style={styles.top_bar_lable}>
              {commonString.header_exam_result}
            </Text>
          </ImageBackground> */}
        
          <View style={styles.card_view}>
            <View
              style={{
                marginTop: getHeightWidth(true, 30),
                height: getHeightWidth(true, 63),
                justifyContent: 'space-between',
              }}>
              <Text style={styles.text_congratulations}>{getStringMessage('lblCongratulations')}</Text>
              <Text style={styles.text_completed}>{getStringMessage('lblYouHaveCompleted')}</Text>
            </View>
            <View
              style={{alignItems: 'center', marginTop: getHeightWidth(true, 30)}}>
  
              <CirclularProgressbar 
                progress={(totalCorrectAns/totalQues) * 100} 
                radius={heightPercentageToDP(10)} 
                strokeColor={colors.dark_blue} 
                strokeWidth={25} 
                text={`${totalCorrectAns}/${totalQues}`} 
                textColor={colors.dark_blue}
              />
            </View>
  
            <View style={commonStyle.marginHorizontal}>
              <CustomButton
                text={getStringMessage('lblBackToHome')}
                marginTop={getHeightWidth(true, 30)}
                marginBottom={getHeightWidth(true, 30)}
                onPress={() => {
                  printLog("Navigate To Training Stack")

                  // route.params.isTraining ? 
                    // navigation.navigate('TrainingStack', { screen: 'TrainingTopics', })
                  // :
                    // navigation.navigate('TrainingStack')

                  navigation.reset({
                    index: 0,
                    routes: [{ 
                        name: STACK.BOTTOM_TAB,
                        state: {
                          routes: [{
                            name : STACK.TRAINING_STACK
                          }]
                        }
                      },
                    ]
                  })

                }}
              />
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
}

export default TrainingExamResultScreen;