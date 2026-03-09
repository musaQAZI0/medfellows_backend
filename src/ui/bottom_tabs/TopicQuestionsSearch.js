import React, { useEffect, useState } from "react";
import { FlatList, SafeAreaView, TextInput, TouchableOpacity, View, Text, Image, Keyboard } from "react-native";

import { getHeightWidth, printLog } from "../../utils/utility";
import commonStyle from '../../styles/commonStyles';
import { colors } from "../../utils/theme";
import Loader from "../../components/Loader";
import Header from "../../components/Header";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "../../utils/ResponsiveScreen";
import styles from "../../styles/TopicQuestionSearchStyle";
import authRequest from "../../api/authRequest";
import { apiPaths } from "../../api/apiPath";
import * as session from "../../utils/session";
import { STACK } from "../../utils/constants";
import imagePath from "../../utils/imagePath";
// Import STRINGS
import { STRINGS } from "../../utils/strings";

let userInfo = null;

const TopicQuestionsSearch = ({ navigation, route }) => {
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [searchText, setSearchText] = useState("");
    const [questionList, setQuestionList] = useState([]);
    const [isInitialEntered, setInitialEntered] = useState(true);
    const [isAPICallEnd, setAPICallEnd] = useState(false);

    const subjectName = route.params?.subItem?.subjectName || "";

    useEffect(() => {
        session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
            if (response) {
                userInfo = response;
            }
        });
    }, []);

    const getSearchQuestions = () => {
        setIsRefreshing(true);
        const postBody = {
            cust_id: userInfo.id,
            subject_id: route.params.subItem.id,
            search: searchText
        };

        authRequest(apiPaths.TOPIC_ALL_QUESTION_SEARCH, postBody, true, false)
            .then((response) => {
                setIsRefreshing(false);
                setAPICallEnd(true);
                setQuestionList(response.result);
            }).catch(() => {
                setAPICallEnd(true);
                setIsRefreshing(false);
            });
    };

    const renderQuestionItem = ({ item }) => (
        <TouchableOpacity
            style={styles.questionViewStyle}
            onPress={() => {
                navigation.navigate(STACK.HOME_SINGLE_QUES_QUIZ_SCREEN, {
                    subName: subjectName,
                    questions: [item]
                });
            }}
        >
            <Text style={styles.questionTextStyle}>{item.question}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[commonStyle.container, { backgroundColor: colors.light_purple }]}>
            <Loader isVisible={isRefreshing} />

            <Header
                heading={STRINGS.SEARCH_TITLE} //
                isShowBackButton={true}
                onBack={() => navigation.goBack()}
            />

            <View style={[commonStyle.marginHorizontal, { flex: 1, marginBottom: hp(1) }]}>
                <View style={{ flexDirection: 'row', marginBottom: hp(1) }}>
                    <TextInput
                        style={[styles.lblSearchStyle, { flex: 9 }]}
                        placeholder={STRINGS.SEARCH_PLACEHOLDER} //
                        placeholderTextColor={colors.color_gray_placeholder}
                        onChangeText={setSearchText}
                        value={searchText}
                    />

                    <TouchableOpacity
                        style={{ flex: 1, marginLeft: wp(2), alignItems: 'center', justifyContent: 'flex-start', marginTop: hp(1) }}
                        onPress={() => {
                            if (searchText.trim().length > 0) {
                                if (isInitialEntered) setInitialEntered(false);
                                Keyboard.dismiss();
                                getSearchQuestions();
                            }
                        }}
                    >
                        <Image
                            source={imagePath.ic_search}
                            style={{ height: getHeightWidth(true, 28), width: getHeightWidth(false, 28) }}
                            tintColor={colors.dark_blue}
                        />
                    </TouchableOpacity>
                </View>

                {questionList.length > 0 ? (
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        data={questionList}
                        renderItem={renderQuestionItem}
                        keyExtractor={(item, index) => index.toString()}
                    />
                ) : (
                    <View style={commonStyle.empty_view}>
                        {isInitialEntered ? (
                            <Text style={commonStyle.text_empty_view}>
                                {STRINGS.SEARCH_INITIAL_TEXT.replace('##', subjectName)}
                            </Text>
                        ) : isAPICallEnd ? (
                            <View style={commonStyle.empty_view}>
                                <Text style={commonStyle.text_empty_view}>{STRINGS.NO_DATA_AVAILABLE}</Text>
                                <Text style={commonStyle.text_empty_view}>
                                    {STRINGS.SEARCH_NO_RESULTS_FOR_SUB.replace('##', subjectName)}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
};

export default TopicQuestionsSearch;