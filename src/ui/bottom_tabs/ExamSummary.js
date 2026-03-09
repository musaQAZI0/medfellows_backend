import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import commonStyle from '../../styles/commonStyles';
import { colors, fontSize, fonts } from "../../utils/theme";
import Loader from "../../components/Loader";
import Header from "../../components/Header";
import { getHeightWidth, getStringMessage, printLog } from "../../utils/utility";
import authRequest from "../../api/authRequest";
import { apiPaths } from "../../api/apiPath";
import * as session from '../../utils/session';
import { heightPercentageToDP } from "../../utils/ResponsiveScreen";
import { STACK } from "../../utils/constants";

const ExamSummary = ({navigation, route}) => {

    const [isRefreshing, setIsRefreshing] = useState(false);
    const [examArray, setExamArray] = useState([]);

    useEffect(() => {
        session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
          printLog('userInfoo--->', response, true);
          userData = response;
          getExamSummary(response.id);
        });

    }, []);

    const getExamSummary = (userID) => {
        setIsRefreshing(true)

        const postBody = {
            cust_id : userID,
            exam_id : route.params.examId
        }

        printLog("GetExamSummary_Request : ", postBody, true)
        authRequest(apiPaths.EXAM_SUMMARY, postBody, true, false)
        .then((response) => {

            setIsRefreshing(false)
            printLog("GetExamSummary_Response : ", response, true)

            if (response.summary.length > 0) {
                setExamArray(response.summary)
            }

        }).catch((error) => {
            setIsRefreshing(false)
            printLog("GetExamSummary_Error : ", error, true)
        })
    }

    const renderExamItem = ({item, index}) => {

        const given = item.given_answer != null ? item.given_answer : ''

        const givenAns = item.options.find((data) => data?.id === given)
        const correctAns = item.options.find((data) => data?.isCorrectAnswer === 1)
        printLog("Correct Ans ", correctAns, true)
        // Alert.alert(correctAns)

        var isBothAnsSame = false
        if (givenAns?.id === correctAns?.id) {
            isBothAnsSame = true
        }

        return (
            <View
                key={index}
                style = {[{
                    // flex : 1,
                    paddingVertical : getHeightWidth(true, 20),
                    borderBottomWidth : 0.2,
                    borderBottomColor : colors.dark_blue,
                    flexDirection : 'row'
                }]}>

                <Text style = {{
                    fontSize : fontSize.px_20,
                    marginRight : getHeightWidth(false, 8),
                    fontFamily : fonts.Bold,
                    color : colors.dark_blue

                }}>{`${index + 1})`}</Text>

                <View style = {{flex : 1}}>

                    <Text style = {{
                        fontSize : fontSize.px_16,
                        fontFamily : fonts.Bold,
                        color : colors.dark_blue,
                        // width  :'80%'
                    }}>{item.question}
                    </Text>

                    <View style = {{marginTop : heightPercentageToDP(1)}}>
                        {
                            !isBothAnsSame && item.given_answer != null ?
                            <Text style = {{
                                fontSize : fontSize.px_14,
                                fontFamily : fonts.Medium,
                                color : colors.red,


                            }}>{`${getStringMessage('lblGiven')} : `}
                                <Text style = {{color : colors.dark_blue,}}>{givenAns?.questionImageText}</Text>
                            </Text>
                            :
                            null
                        }

                        {
                            correctAns != undefined ?
                            <Text style = {{
                                fontSize : fontSize.px_14,
                                fontFamily : fonts.Medium,
                                color : colors.color_parrot_green,
                                marginTop : isBothAnsSame ? heightPercentageToDP(0) : heightPercentageToDP(0.5)

                            }}>
                                {correctAns?.questionImageText != null &&  <Text style = {{color : colors.dark_blue,}}>{`${getStringMessage('lblCorrect')} : ${correctAns?.questionImageText}`}</Text>}

                            </Text>
                            :
                            null
                        }


                    </View>
                </View>
            </View>
        );
    }

    const renderHeader = () => {
        return (
            <View>
                <Text style = {{fontSize : fontSize.px_18,
                        fontFamily : fonts.Bold,
                        color : colors.dark_blue,
                        marginTop : getHeightWidth(true, 20)
                    }}>{route.params.title}</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={[commonStyle.container, {backgroundColor: colors.light_purple}]}>

            <View style={commonStyle.container}>
                <Loader isVisible={isRefreshing} />

                <Header
                    heading={getStringMessage('header_exam_summary')} //Exam Summary
                    isShowBackButton={true}
                    onBack={() => {
                        if(route.params?.isFromResult != undefined && route.params?.isFromResult == true){
                            navigation.reset({
                                index: 0,
                                routes: [{
                                    name: STACK.BOTTOM_TAB,
                                  }
                                ]
                              })
                        }else{
                            navigation.goBack()
                        }
                    }}
                />

                {
                    examArray.length > 0 ?
                    <FlatList
                        style = {[{backgroundColor : colors.color_white, paddingHorizontal : getHeightWidth(true, 20), }]}
                        data={examArray}
                        initialNumToRender={examArray.length}
                        keyExtractor={item => item.questionId.toString()}
                        renderItem={(item,index)=>renderExamItem(item, index)}
                        ListHeaderComponent={() => renderHeader()}
                    />
                    :
                    <View style={commonStyle.empty_view}>
                        <Text style={commonStyle.text_empty_view}>
                            {getStringMessage('lbl_no_data_available')}
                        </Text>
                    </View>
                }
            </View>
        </SafeAreaView>
    );
}

export default ExamSummary;