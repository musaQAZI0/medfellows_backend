import {
    View,
    Text,
    SafeAreaView,
    ScrollView,
    ImageBackground,
    TouchableOpacity,
    FlatList,
    Image,
    Dimensions,
    ActivityIndicator,
    Platform,
} from 'react-native';
import React, { Children, useEffect, useRef, useState } from 'react';
import { commonString } from '../../utils/commonStrings';
import { getHeightWidth, printLog } from '../../utils/utility';
import imagePath from '../../utils/imagePath';
import styles from '../../styles/quizStyle';
import descriptionStyle from '../../styles/descriptionStyle';
import commonStyle from '../../styles/commonStyles';
import { colors } from '../../utils/theme';
import DialogComment from '../../components/DialogComment';
import authRequest from '../../api/authRequest';
import { apiPaths } from '../../api/apiPath';
import Loader from '../../components/Loader';
import { getStringMessage } from '../../utils/utility';
import * as session from '../../utils/session';
import Video from '../../components/CompatVideo';
import ImageViewerDialogue from '../../components/ImageViewerDialogue';
import LongPressGraphics from '../../components/LongPressGraphics';
import Markdown from 'react-native-markdown-display';

const SingleQuesQuizScreen = ({ navigation, route }) => {
    const [showDialog, setShowDialog] = useState(false);
    const [subjectName, setSubjectName] = useState('');
    const [isClick, setIsClick] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [questions, setQuestions] = useState([]);
    const questionRef = useRef();
    questionRef.current = questions
    const [description, setDescription] = useState([]);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isDataAvailable, setIsDataAvailable] = useState(true);
    const [userInfo, setUserInfo] = useState(null);
    const [comments, setCommentsArray] = useState([]);
    const [quesId, setQuesId] = useState('');
    const [parentId, setParentId] = useState('0');
    const [writeComment, setWriteComment] = useState('');
    const [isParent, setIsParent] = useState('0');
    const [isReply, setIsReply] = useState(false);

    const [commentCount, setCommentCount] = useState(0);
    const [isCorrectOptExists, setCorrectOptExists] = useState(false)

    const videoRef = useRef(null);

    const [isShowImagePreview, setShowImagePreview] = useState(false)
    const [imagePreviewURL, setImagePreviewURL] = useState('')

    const [isImageOption, setIsImageOption] = useState(false);

    //LongPressInfo
    const [isIntroModalVisible, setIsIntroModalVisible] = useState(false)

    const viewRef = useRef([]);
    const [imagePositions, setImagePositions] = useState(null)
    const imagePositionsRef = useRef();
    imagePositionsRef.current = imagePositions

    useEffect(() => {
        session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
            printLog('userInfoo--->', response, true);
            setUserInfo(response);
        });

        console.log("Routes_SingleQuestionQuizScreen : ----->", JSON.stringify(route.params))
        const { subName } = route?.params;
        setSubjectName(subName);

        if (route.params?.questions != undefined) {
            setQuestions(route.params?.questions)
        }

    }, []);

    useEffect(() => {

        if (questionRef.current.length > 0) {
            setQuesId(questionRef.current[currentIndex].questionId);
            handleHTMLCommentView();
        }
        printLog("Quizzzzzz")

    }, [currentIndex])

    useEffect(() => {
        setTimeout(() => {
            if (viewRef.current != null) {
                questionRef.current[currentIndex]?.options?.forEach((_, index) => {
                    const ref = viewRef.current[index];
                    if (ref) {
                        ref.measure((fx, fy, width, height, px, py) => {
                            console.log(`Item ${index} width: ${width}`);
                            console.log(`Item ${index} height: ${height}`);
                            console.log(`Item ${index} X offset to frame: ${fx}`);
                            console.log(`Item ${index} Y offset to frame: ${fy}`);
                            console.log(`Item ${index} X offset to page: ${px}`);
                            console.log(`Item ${index} Y offset to page: ${py}`);

                            if (imagePositionsRef.current == null) {
                                setImagePositions({
                                    top: py,
                                    left: px,
                                    height: height,
                                    width: width
                                })
                                console.log("optionIndex---->", index, true)
                            }
                        });

                        session.getPrefData(session.SESSION_NAME.IMAGE_INTRO, (resType, response) => {
                            if (response == null || response == '' || response == undefined) {
                                setTimeout(() => {
                                    setIsIntroModalVisible(true)
                                }, 500);
                            }
                        })
                    }
                });
            }
        }, 1000);
    }, [questionRef.current, currentIndex]);

    const getCommentCount = (quesId) => {
        setIsRefreshing(true);

        const postBody = {
            questionId: quesId,
        };
        printLog('CommentCountApiRequest--->', postBody, true);
        authRequest(apiPaths.GET_COMMENTS_COUNT, postBody, true, false).then(response => {
            setIsRefreshing(false);

            if (response.status == 1) {
                printLog('CommentCountApiResponse--->', response.result, true);
                setCommentCount(response.result);
            }
        }).catch(e => {
            console.log('CommentCountApiError--->', e.message);
            setIsRefreshing(false);
        })
    };

    const createComment = ({
        userId,
        questionId,
        comment,
        is_parent,
        parentId,
    }) => {

        setIsRefreshing(true);
        const postBody = {
            userId: userId,
            questionId: questionId,
            comment: comment,
            is_parent: is_parent,
            parentId: parentId,
        };
        printLog('CreateCommentApiRequest--->', postBody, true);
        authRequest(apiPaths.CREATE_COMMENTS, postBody, true, false).then(
            response => {
                printLog('CreateCommentApiResponse--->', response.result, true);
                console.log('PARENT ID--->', parentId);
                getComments(quesId != '' ? quesId : questionRef.current[currentIndex].questionId);
                setIsRefreshing(false);
                setWriteComment('');
                setIsReply(false)
                setIsParent('0');
                setParentId('0');
            },
        ).catch(e => {
            console.log(e.message);
            setIsRefreshing(false);
        })
    };

    const getComments = (quesId) => {

        printLog("Question ID ===>>> : ", quesId)

        setIsRefreshing(true);
        const postBody = {
            questionId: quesId,
        };
        printLog('getCommentApiRequest--->', postBody, true);
        authRequest(apiPaths.GET_ALL_COMMENTS, postBody, true, false).then(
            response => {
                printLog('getCommentsApiResponse--->', response.result, true);
                printLog(
                    'commentlength--->',
                    response.result.length.toString(),
                    true,
                );

                setCommentsArray(response.result);
                setShowDialog(true);
                onPressReply(null)
                setIsRefreshing(false);
            },
        ).catch(e => {
            console.log(e.message);
            setIsRefreshing(false);
        })
    };

    const onPressReply = item => {

        if (item != null) {
            setIsReply(true);
            setIsParent('1');
            console.log('ITEM--> Reply', item);
            setParentId(item.id ? item.id : '0');
        } else {
            setIsReply(false);
            setIsParent('0');
            console.log('ITEM--> Reply', item);
            setParentId('0');
        }

        getCommentCount(questionRef.current[currentIndex].questionId)
    };

    const handleOptionClick = index => {

        printLog(`Question ID : ${questionRef.current[currentIndex].questionId}, Option ID : ${questionRef.current[currentIndex].options[index].id}`)

        const updatedData = questionRef.current.map((itemQues, indexQues) => {
            if (currentIndex == indexQues) {

                const updatedOpts = itemQues.options.map((itemOpt, indexOpt) => {

                    if (index === indexOpt) {
                        return {
                            ...itemOpt,
                            isOptClicked: true
                        }
                    } else {
                        return {
                            ...itemOpt,
                            isOptClicked: itemOpt.isCorrectAnswer == '1' ? true : false
                        }
                    }

                })

                return {
                    ...itemQues,
                    isAnsClicked: true,
                    selectedOptionID: questionRef.current[currentIndex].options[index].id,
                    options: updatedOpts
                }
            } else {
                return itemQues
            }
        })

        printLog("Updated Question Data : ", updatedData, true)
        setQuestions(updatedData);

        setIsClick(true);

        handleHTMLCommentView();
        setQuesId(questionRef.current[currentIndex].questionId);
    };

    const handleHTMLCommentView = () => {
        const regex = /<[^>]*>/mgi
        const text = questionRef.current[currentIndex].description || ''
        const text_without_tags = text.replace(regex, "")

        setDescription(text_without_tags);
    }

    const OptionView = ({ text, index, onPress }) => {
        return (
            <TouchableOpacity
                style={{ flex: 1, marginLeft: isImageOption ? index % 2 != 0 ? getHeightWidth(false, 20) : 0 : 0 }}
                onPress={() => onPress()}
            >
                {/* <View style={styles.option_card}>
              <Text style={styles.text_options}>{text}</Text>
            </View> */}

                {
                    isImageOption &&
                    <View style={[styles.option_card, {
                        height: getHeightWidth(true, 100),
                        width: (Dimensions.get('screen').width - getHeightWidth(false, 60)) / 2,
                    }]}>
                        <Text style={styles.text_options}>{text}</Text>
                    </View>
                }

                {
                    !isImageOption &&
                    <View style={[styles.option_card, { flex: 1 }]}>
                        <Text style={styles.text_options}>{text}</Text>
                    </View>
                }
            </TouchableOpacity>
        );
    };

    const OptionViewImage = ({ text, index, image, arrayLength, onPress }) => {
        const [isImageRefreshing, setIsImageRefreshing] = useState(false);
        const isEven = arrayLength % 2 == 0 ? true : false

        return (
            <TouchableOpacity
                style={[{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: index % 2 != 0 ? getHeightWidth(false, 20) : 0 }]}
                onPress={() => onPress()}
                onLongPress={() => {
                    setImagePreviewURL(image)
                    setShowImagePreview(true)
                }}
                ref={(ref) => (viewRef.current[index] = ref)}
            >
                <View style={[styles.option_card]}>
                    {/* <Text style={styles.text_options}>{text}</Text> */}
                    <Image
                        source={{ uri: image }}
                        style={styles.commonImageAnsStyle}
                        resizeMode='cover'
                        onLoadStart={() => setIsImageRefreshing(true)}
                        onLoadEnd={() => setIsImageRefreshing(false)}
                    />
                    {isImageRefreshing && 
                        <View style={{position : 'absolute', top : 0, bottom : 0, left : 0, right : 0, justifyContent : 'center'}}>
                        <ActivityIndicator />
                        </View>
                    }
                </View>
            </TouchableOpacity>
        );
    };

    const RightAnswerView = ({ text, index, arrayLength, onPress }) => {
        const isEven = arrayLength % 2 == 0 ? true : false

        return (
            <TouchableOpacity style={{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: isImageOption ? index % 2 != 0 ? getHeightWidth(false, 20) : 0 : 0 }}>
                <View style={[styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
                    <View style={styles.card_right_ans_lable}>
                        <Text style={styles.lable_correct_ans}>
                            {getStringMessage('lblCorrectAnswer')}
                        </Text>
                    </View>
                </View>
                {/* <View style={styles.right_ans_card}>
                    <Text style={styles.right_ans_text}>{text}</Text>
                </View> */}

                {
                    isImageOption &&
                    <View style={[styles.right_ans_card, {
                        height: getHeightWidth(true, 100),
                        width: (Dimensions.get('screen').width - getHeightWidth(false, 60)) / 2,
                    }]}>
                        <Text style={styles.right_ans_text}>{text}</Text>
                    </View>
                }

                {
                    !isImageOption &&
                    <View style={[styles.right_ans_card, { flex: 1 }]}>
                        <Text style={styles.right_ans_text}>{text}</Text>
                    </View>
                }
            </TouchableOpacity>
        );
    };

    const RightAnswerViewImage = ({ text, image, index, arrayLength, onPress }) => {
        const isEven = arrayLength % 2 == 0 ? true : false

        return (
            <TouchableOpacity style={[{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: index % 2 != 0 ? getHeightWidth(false, 20) : 0 }]}>
                <View style={[styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
                    <View style={styles.card_right_ans_lable}>
                        <Text style={styles.lable_correct_ans}>
                            {getStringMessage('lblCorrectAnswer')}
                        </Text>
                    </View>
                </View>
                <View style={styles.right_ans_card}>
                    {/* <Text style={styles.right_ans_text}>{text}</Text> */}
                    <Image
                        source={{ uri: image }}
                        style={styles.commonImageAnsStyle}
                        resizeMode='cover'
                    />
                    <TouchableOpacity
                        style={[styles.commonImageAnsStyle, { position: 'absolute', backgroundColor: colors.color_parrot_green_borders_opacity }]}
                        onLongPress={() => {
                            setImagePreviewURL(image)
                            setShowImagePreview(true)
                        }}
                    />
                </View>
            </TouchableOpacity>
        );
    };

    const WrongAnswerView = ({ text, index, arrayLength, onPress }) => {
        const isEven = arrayLength % 2 == 0 ? true : false

        return (
            <TouchableOpacity style={{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: isImageOption ? index % 2 != 0 ? getHeightWidth(false, 20) : 0 : 0 }}>
                <View style={[styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
                    <View style={styles.card_your_ans_lable}>
                        <Text style={styles.lable_your_ans}>
                            {isCorrectOptExists ? getStringMessage('lblYourAnswer') : getStringMessage('lblCurrentAns')}
                        </Text>
                    </View>
                </View>
                {/* <View style={styles.wrong_ans_card}>
              <Text style={styles.wrong_ans_text}>{text}</Text>
            </View> */}

                {
                    isImageOption &&
                    <View style={[styles.wrong_ans_card, {
                        height: getHeightWidth(true, 100),
                        width: (Dimensions.get('screen').width - getHeightWidth(false, 60)) / 2,
                    }]}>
                        <Text style={styles.wrong_ans_text}>{text}</Text>
                    </View>
                }

                {
                    !isImageOption &&
                    <View style={[styles.wrong_ans_card, { flex: 1 }]}>
                        <Text style={styles.wrong_ans_text}>{text}</Text>
                    </View>
                }
            </TouchableOpacity>
        );
    };

    const WrongAnswerViewImage = ({ text, index, image, arrayLength, onPress }) => {
        const isEven = arrayLength % 2 == 0 ? true : false
        
        return (
            <TouchableOpacity style={[{ flex: !isEven && arrayLength == index + 1 ? 0.4 : 1, marginLeft: index % 2 != 0 ? getHeightWidth(false, 20) : 0 }]}>
                <View style={[styles.style_align_justify_center, {marginLeft: !isEven && arrayLength == index + 1 ? getHeightWidth(false, 20) : 0}]}>
                    <View style={styles.card_your_ans_lable}>
                        <Text style={styles.lable_your_ans}>
                            {isCorrectOptExists ? getStringMessage('lblYourAnswer') : getStringMessage('lblCurrentAns')}
                        </Text>
                    </View>
                </View>
                <View style={styles.wrong_ans_card}>
                    {/* <Text style={styles.wrong_ans_text}>{text}</Text> */}
                    <Image
                        source={{ uri: image }}
                        style={styles.commonImageAnsStyle}
                        resizeMode='cover'
                    />
                    <TouchableOpacity
                        style={[styles.commonImageAnsStyle, { position: 'absolute', backgroundColor: colors.color_marun_wrong_ans_opacity, }]}
                        onLongPress={() => {
                            setImagePreviewURL(image)
                            setShowImagePreview(true)
                        }}
                    />
                </View>
            </TouchableOpacity>
        );
    };

    function renderOptionItem(item, index, isImageOption, arrayLength) {

        if (index == arrayLength - 1) {
            setIsImageOption(isImageOption)
        }


        if (item?.questionImageUrl != null) {

            if (item.isOptClicked) {
                if (item.isCorrectAnswer == 1) {
                    return <RightAnswerViewImage text={item.questionImageText} index={index} image={item.questionImageUrl} arrayLength={arrayLength}/>;
                } else {
                    return <WrongAnswerViewImage text={item.questionImageText} index={index} image={item.questionImageUrl} arrayLength={arrayLength}/>;
                }
            } else {
                return (
                    <OptionViewImage
                        text={item.questionImageText}
                        index={index}
                        arrayLength={arrayLength}
                        image={item.questionImageUrl}
                        onPress={() => handleOptionClick(index)}
                    />
                );
            }

        } else {

            if (item.isOptClicked) {
                if (item.isCorrectAnswer == 1) {
                    return <RightAnswerView text={item.questionImageText} index={index} arrayLength={arrayLength}/>;
                } else {
                    return <WrongAnswerView text={item.questionImageText} index={index} arrayLength={arrayLength}/>;
                }
            } else {
                return (
                    <OptionView
                        text={item.questionImageText}
                        index={index}
                        onPress={() => handleOptionClick(index)}
                    />
                );
            }
        }

    }

    function renderQuizItem({ item, index }) {

        // printLog("Current Index :::::::: ", index , true)
        const data = item.options.find(itemOpt => { return itemOpt.isCorrectAnswer == '1' })
        const isCorrectAnsExists = typeof data === "object" ? true : false;
        printLog("IsCorrectAnswerExists :::::::::: ", isCorrectAnsExists, true)
        setCorrectOptExists(isCorrectAnsExists)

        return (
            <View style={{ alignItems: 'center' }}>
                <Text style={styles.style_question}>{item.question}</Text>

                {
                    item.videoUrl != null ?
                        item.videoUrl.includes('.mp4') ?
                            <TouchableOpacity
                                style={styles.commonImageQueContainerStyle}
                                onPress={() => {
                                    setImagePreviewURL(item.videoUrl)
                                    setShowImagePreview(true)
                                }}
                            >
                                <Video
                                    source={{ uri: item.videoUrl }}
                                    ref={videoRef}
                                    onError={() => {
                                        printLog("Error Loading Video!!!!")
                                    }}
                                    style={styles.commonImageQueStyle}
                                    resizeMode="cover"
                                />
                            </TouchableOpacity>
                            :
                            <TouchableOpacity
                                style={styles.commonImageQueContainerStyle}
                                onPress={() => {
                                    setImagePreviewURL(item.videoUrl)
                                    setShowImagePreview(true)
                                }}
                            >
                                <Image
                                    source={{ uri: item.videoUrl }}
                                    style={styles.commonImageQueStyle}
                                    resizeMode='cover'
                                />
                            </TouchableOpacity>
                        :
                        null
                }
            </View>
        );
    }

    return (
        <SafeAreaView style={commonStyle.container}>
            <View style={[commonStyle.container]}>

                <LongPressGraphics
                    isVisible={isIntroModalVisible}
                    positions={imagePositionsRef.current}
                    submitActionButton={() => {
                        session.setPrefData(session.SESSION_NAME.IMAGE_INTRO, true, (resType, response) => {
                            setIsIntroModalVisible(false)
                        })
                    }}
                />
                <Loader isVisible={isRefreshing} />

                <ImageViewerDialogue
                    imageURL={imagePreviewURL}
                    isVisible={isShowImagePreview}
                    onClose={() => setShowImagePreview(false)}
                />

                <View
                    style={[
                        commonStyle.container,
                        { backgroundColor: colors.light_purple },
                    ]}>
                    {isDataAvailable && (

                        <View style={styles.question_lable_view}>
                            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                                <Text style={styles.lable_question}>{`${getStringMessage('lblQuestion')} 1/1`}</Text>

                            </View>
                        </View>
                    )}
                    <View>
                        <ImageBackground
                            source={imagePath.img_top_background}
                            style={styles.img_background}
                            resizeMode='cover'
                        >
                            <View style={[styles.style_align_justify_center]}>
                                {/* Leave */}
                                <TouchableOpacity
                                    onPress={() => {
                                        navigation.goBack();
                                    }}
                                    style={[styles.text_skip_View_style, { left: 10 }]}
                                >
                                    <Text style={styles.text_leave}>{getStringMessage('lblLeave')}</Text>
                                </TouchableOpacity>

                                {/* Topic Name */}
                                <Text style={styles.text_heading} numberOfLines={2}>{subjectName}</Text>
                            </View>

                        </ImageBackground>
                    </View>

                    {!isDataAvailable && (
                        <View style={commonStyle.empty_view}>
                            <Text style={commonStyle.text_empty_view}>
                                {getStringMessage('lbl_no_data_available')}
                            </Text>
                        </View>
                    )}

                    {isDataAvailable && (
                        <ScrollView
                            style={[
                                commonStyle.container,
                                {
                                    // marginBottom: getHeightWidth(true, 80),
                                    borderBottomLeftRadius: getHeightWidth(false, 14),
                                    borderBottomRightRadius: getHeightWidth(false, 14),
                                    backgroundColor: colors.color_white,
                                },
                            ]}
                            contentInsetAdjustmentBehavior="automatic"
                            >
                            <View style={[commonStyle.marginHorizontal, { marginBottom: getHeightWidth(true, 80) }]}>
                                <FlatList
                                    data={
                                        questionRef.current[currentIndex] ? [questionRef.current[currentIndex]] : []
                                    }
                                    renderItem={({ item, index }) => renderQuizItem({ item, index })}
                                    keyExtractor={(item, index) => index.toString()}
                                />

                                <View>
                                    {/* <FlatList
                                        data={questionRef.current[currentIndex]?.options || []}
                                        renderItem={({ item, index }) =>
                                            renderOptionItem({ item, index })
                                        }
                                        keyExtractor={(item, index) => index.toString()}
                                    /> */}

                                    {
                                        questionRef.current[currentIndex]?.options.some(option => option.questionImageUrl && option.questionImageUrl.trim() !== "") == true &&

                                        // questionRef.current[currentIndex]?.options[0].questionImageUrl != null &&  
                                        <FlatList
                                            style={{ paddingBottom: getHeightWidth(true, 10) }}
                                            data={questionRef.current[currentIndex]?.options || []}
                                            numColumns={2}
                                            renderItem={({ item, index }) =>
                                                renderOptionItem(item, index, true, questionRef.current[currentIndex]?.options.length)
                                            }
                                            keyExtractor={(item, index) => index.toString()}
                                        />
                                    }

                                    {
                                        questionRef.current[currentIndex]?.options.some(option => option.questionImageUrl && option.questionImageUrl.trim() !== "") == false &&
                                        <FlatList
                                            style={{ paddingBottom: getHeightWidth(true, 10), }}
                                            data={questionRef.current[currentIndex]?.options || []}
                                            numColumns={1}
                                            renderItem={({ item, index }) =>
                                                renderOptionItem(item, index, false, questionRef.current[currentIndex]?.options.length)
                                            }

                                            keyExtractor={(item, index) => index.toString()}
                                        />
                                    }
                                </View>

                                <View>
                                    {isClick && (
                                        <TouchableOpacity
                                            onPress={() => {
                                                getComments(quesId != '' ? quesId : questionRef.current[currentIndex].questionId)
                                            }}>
                                            <View style={[styles.option_card, { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}>
                                                <View style={[styles.view_comments, {}]}>
                                                    <Text style={styles.text_comments}>
                                                        {
                                                            `${getStringMessage('lblViewComments')}${' '}${commonString.opening_brace}${commentCount}${commonString.closing_brace}`
                                                        }
                                                    </Text>
                                                </View>
                                                <Image
                                                    source={imagePath.ic_right_arrow}
                                                    style={styles.image_right_arrow}
                                                    resizeMode='cover'
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    )}

                                    {
                                        isClick && description != '' ?
                                            (
                                                <View>
                                                    <Text style={styles.lable_explanation}>
                                                        {getStringMessage('lblExplanation')}
                                                    </Text>
                                                    <Text style={styles.text_explation_value}>
                                                        <Markdown style={Platform.OS==='ios'?{}:descriptionStyle}>
                                                            {description}
                                                        </Markdown>
                                                    </Text>
                                                </View>
                                            )
                                            :
                                            null
                                        // <WebView
                                        //     // originWhitelist={['*']}
                                        //     source={{ html: description }}
                                        // />
                                    }
                                </View>
                            </View>
                        </ScrollView>
                    )}

                    <DialogComment
                        isLoading={isRefreshing}
                        isVisible={showDialog}
                        onClose={() => {
                            setWriteComment('');
                            setShowDialog(false);
                        }}
                        data={comments}
                        onChange={setWriteComment}
                        value={writeComment}
                        userID={userInfo?.id}
                        userInfo={userInfo}
                        onPress={() => {
                            if (isReply) {
                                console.log('ISPARENT', isParent);
                                console.log('QUESID', quesId);
                                console.log('parentId', parentId);

                                createComment({
                                    userId: userInfo.id,
                                    questionId: quesId != '' ? quesId : questionRef.current[currentIndex].questionId,
                                    comment: writeComment,
                                    is_parent: isParent,
                                    parentId: parentId,
                                });
                            } else {
                                createComment({
                                    userId: userInfo.id,
                                    questionId: quesId != '' ? quesId : questionRef.current[currentIndex].questionId,
                                    comment: writeComment,
                                    is_parent: 0,
                                    parentId: 0,
                                });
                            }
                        }}
                        onReply={onPressReply}
                        showReplyView={isReply}
                        onGetComment={() => getComments(quesId != '' ? quesId : questionRef.current[currentIndex].questionId)}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

export default SingleQuesQuizScreen;
