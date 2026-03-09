import React, { useEffect, useState } from "react";
import { FlatList, SafeAreaView, TextInput, TouchableOpacity, View, Text, Image, Keyboard } from "react-native";

import { getHeightWidth, getStringMessage, printLog } from "../../utils/utility";
import commonStyle from '../../styles/commonStyles';
import { colors } from "../../utils/theme";
import Loader from "../../components/Loader";
import Header from "../../components/Header";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "../../utils/ResponsiveScreen";
import styles from "../../styles/TopicQuestionSearchStyle";
import CustomButton from "../../components/CustomButton";
import authRequest from "../../api/authRequest";
import { apiPaths } from "../../api/apiPath";
import * as session from "../../utils/session";
import { STACK } from "../../utils/constants";
import imagePath from "../../utils/imagePath";

let userInfo = null;

const TrainingTopicQuestionsSearch = ({ navigation, route }) => {
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [searchText, setSearchText] = useState("");

    const [questionList, setQuestionList] = useState([]);
    const [isInitialEntered, setInitialEntered] = useState(true)
    const [isAPICallEnd, setAPICallEnd] = useState(false)

    useEffect(() => {
        printLog("Route.Params Training : ", route.params, true)

        session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
            if (response != undefined && response != null) {
                printLog('userInfoo--->', response, true);
                userInfo = response
            }
        })

    }, [])

    const getSearchQuestions = () => {

        setIsRefreshing(true)

        const postBody = {
            cust_id: userInfo.id,
            subject_id: route.params.subItem.id,
            search: searchText
        }

        printLog("Get_TopicAllQuestion_Request : ", postBody, true)

        authRequest(apiPaths.TOPIC_ALL_QUESTION_SEARCH, postBody, true, false)
            .then((response) => {

                setIsRefreshing(false)
                printLog("Get_TopicAllQuestion_Response : ", response, true)

                setAPICallEnd(true)
                setQuestionList(response.result)

            }).catch((error) => {

                printLog("Get_TopicAllQuestion_Error : ", error, true)
                setAPICallEnd(true)
                setIsRefreshing(false)
            })
    }

    const renderQuestionItem = ({ item, index }) => {

        // printLog("Item : ", item.questionId, true)

        return (
            <TouchableOpacity
                style={styles.questionViewStyle}
                onPress={() => {
                    //   printLog(`Topic ID : ${route.params.topicId}, Topic Name : ${route.params.topicName}, currentIndex : ${index}`)

                    const arrQues = [];
                    arrQues.push(item)

                    navigation.navigate(STACK.TRAINING_SINGLE_QUES_QUIZ_SCREEN, {
                        subName: route.params.subItem.subjectName,
                        questions: arrQues
                    })
                }}
            >
                <Text style={styles.questionTextStyle}>{item.question}</Text>
            </TouchableOpacity>

        );
    }

    return (
        <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>
            <Loader isVisible={isRefreshing} />

            <Header
                heading={getStringMessage('lbl_search')}
                isShowBackButton={true}
                onBack={() => navigation.goBack()}
            />

            <View style={[commonStyle.marginHorizontal, { flex: 1, marginBottom: hp(1), }]}>

                <View style={[{ flexDirection: 'row', marginBottom: hp(1), }]}>
                    <TextInput
                        style={[styles.lblSearchStyle, { flex: 9, }]}
                        placeholder={getStringMessage('lbl_search')}
                        keyboardType={'default'}
                        placeholderTextColor={colors.color_gray_placeholder}
                        onChangeText={setSearchText}
                        value={searchText}
                    />

                    {/* <View style = {{flex : 0.25, marginLeft : wp(2)}}>
                        <CustomButton
                            text={getStringMessage('lblDone')}
                            onPress={() => {
                                getSearchQuestions();
                            }}
                        />
                    </View> */}

                    <TouchableOpacity
                        style={{ flex: 1, marginLeft: wp(2), alignItems: 'center', justifyContent: 'flex-start', marginTop: hp(1) }}
                        onPress={() => {
                            if (searchText.trim().length > 0) {
                                if (isInitialEntered) {
                                    printLog("Initial Enter False")
                                    setInitialEntered(false)
                                }
                                Keyboard.dismiss()
                                getSearchQuestions();
                            }

                        }}
                    >
                        <Image source={imagePath.ic_search} style={{ height: getHeightWidth(true, 28), width: getHeightWidth(false, 28) }} tintColor={colors.dark_blue} />
                    </TouchableOpacity>
                </View>

                {
                    questionList.length > 0 ?

                        <FlatList
                            showsVerticalScrollIndicator={false}
                            data={questionList}
                            renderItem={({ item, index }) => renderQuestionItem({ item, index })}
                            keyExtractor={(item, index) => index.toString()}
                        />
                        :
                        <View style={commonStyle.empty_view}>
                            {
                                isInitialEntered ?
                                    <View style={commonStyle.empty_view}>
                                        <Text style={commonStyle.text_empty_view}>
                                            {getStringMessage('lblSearchAllQuestionInitialText').replace('##', `${route.params.subItem.subjectName}`)}
                                        </Text>
                                    </View>
                                    :
                                    isAPICallEnd ?
                                    <View style={commonStyle.empty_view}>
                                        <Text style={commonStyle.text_empty_view}>
                                            {getStringMessage('lbl_no_data_available')}
                                        </Text>
                                        <Text style={commonStyle.text_empty_view}>
                                            {getStringMessage('lblSearchQuesForSubject').replace('##', `${route.params.subItem.subjectName}`)}
                                        </Text>
                                    </View>
                                    :
                                    null
                            }

                        </View>

                }



            </View>

        </SafeAreaView>
    );
}

export default TrainingTopicQuestionsSearch;