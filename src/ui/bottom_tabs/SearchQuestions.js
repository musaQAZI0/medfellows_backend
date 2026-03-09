import React, { useEffect, useState } from "react";
import { View, Text, Modal, StyleSheet, TouchableOpacity, TextInput, FlatList } from "react-native";
import { getHeightWidth, getStringMessage, printLog } from "../../utils/utility";
import { colors, fontSize, fontWeight, fonts } from "../../utils/theme";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "../../utils/ResponsiveScreen";
import commonStyle from '../../styles/commonStyles'
import CustomButton from "../../components/CustomButton";
import authRequest from "../../api/authRequest";
import { apiPaths } from "../../api/apiPath";
import { err } from "react-native-svg";
import Loader from "../../components/Loader";

const SearchQuestions = ({ isVisible, onClose, onSubmit }) => {

    const [searchQuery, setSearchQuery] = useState('');
    const [filteredQuestions, setFilteredQuestions] = useState([]);
    const [questionData, setQuestionData] = useState([]);
    const [isRefreshing, setIsRefreshing] = useState(false);

    useEffect(() => {
        if (isVisible) {
            //   setFilteredCountries(countryConstant.countryCode); // Set filtered countries
            //   setCountries(countryConstant.countryCode); // Set countries
        }
    }, [isVisible]);

    const filterCountries = (query) => {
        // const filtered = countries.filter(
        //   (country) =>
        //     country.name.toLowerCase().includes(query.toLowerCase()) ||
        //     country.dial_code.includes(query)
        // );
        // setFilteredCountries(filtered);
    };

    const handleSelectCountry = (country) => {
        // onSelect(country);
        // setSearchQuery('')
        onClose();
    };

    const getSearchTextAPI = () => {
        setIsRefreshing(true)

        const postBody = {
            cust_id: 46,
            search: searchQuery
        }

        printLog("SearchQuestion_Request : ", postBody, true)
        authRequest(apiPaths.QUESTION_SEARCH, postBody, true, false)
            .then((response) => {

                setIsRefreshing(false)
                printLog("SearchQuestion_Response : ", response, true)
                setQuestionData(response.result)

            }).catch((error) => {
                setIsRefreshing(false)
                printLog("SearchQuestion_Error : ", error, true)
            })
    }

    const renderQuestions = () => {
        <View style={styles.card_view}>
            <View style={styles.row}>

                <Text style={[styles.item_text, {flex : 8}]} numberOfLines={5}>{item.question}</Text>

            </View>
        </View>
    }


    return (
        <Modal
            animationType="slide"
            transparent={false}
            visible={isVisible}
        >
            <View style={styles.dialog_container}
                onPress={() => {
                    // onClose()
                }}
            >
                <View style={styles.modalContent}>

                <Loader isVisible={isRefreshing}/>

                    {/* <TextInput
                        style={styles.searchInput}
                        placeholder="Search Country"
                        value={searchQuery}
                        onChangeText={(text) => {
                        setSearchQuery(text);
                        filterCountries(text);
                        }}
                    /> */}

                    <View style={[{
                        flexDirection: 'row',
                        marginBottom: hp(1),
                    }]}>

                        <TextInput
                            style={[styles.lblSearchStyle, { flex: 0.75 }]}
                            placeholder={getStringMessage('lbl_search')}
                            keyboardType={'default'}
                            placeholderTextColor={colors.color_gray_placeholder}
                            onChangeText={setSearchQuery}
                            value={searchQuery}
                        />

                        <View style={{ flex: 0.25, marginLeft: getHeightWidth(true, 5), height: getHeightWidth(true, 50), }}>
                            <CustomButton
                                text={getStringMessage('lblDone')}
                                onPress={() => {
                                    getSearchTextAPI()
                                }}
                            />
                        </View>
                    </View>

                    {
                        questionData.length > 0 ?
                        <FlatList
                            data={questionData}
                            keyExtractor={(item) => item.code}
                            renderItem={({ item }) => (
                                <TouchableOpacity onPress={() => {}}>

                                    <View style={styles.countryItem}>
                                        <Text style={{ fontFamily: fonts.Medium, color: colors.color_black, fontSize: fontSize.px_14 }}>{`${item.question}`}</Text>
                                    </View>
                                </TouchableOpacity>
                            )}
                        />
                        :
                        <View style = {{flex : 1, justifyContent : 'center', alignItems : 'center'}}>
                            <Text style = {{fontSize : fontSize.px_18, color : colors.dark_blue}}>No Search Result Found</Text>
                        </View>
                    }

                    <TouchableOpacity onPress={() => {
                        onClose();
                        setSearchQuery('')
                    }} style={styles.closeButton}>
                        <Text style={styles.closeButtonText}>Close</Text>
                    </TouchableOpacity>

                </View>
            </View>
        </Modal>
    );
}

export default SearchQuestions;

const styles = StyleSheet.create({
    dialog_container: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: colors.light_purple,
        padding: 16,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: hp(80)
    },
    searchInput: {
        padding: 10,
        borderBottomWidth: 1,
        borderColor: '#ccc',
    },
    closeButton: {
        padding: 10,
        alignItems: 'center',
    },
    closeButtonText: {
        color: 'blue',
    },

    lblSearchStyle: {
        height: getHeightWidth(true, 50),
        backgroundColor: colors.color_white,
        borderRadius: getHeightWidth(false, 4),
        borderColor: colors.light_white_font_color,
        borderStyle: 'solid',
        borderWidth: 1,
        fontFamily: fonts.Regular,
        fontSize: fontSize.px_18,
        paddingHorizontal: getHeightWidth(false, 15),
    },
    searchContainerStyle: {
        borderRadius: hp(8) / 2,
        alignItems: 'center',
        justifyContent: 'center'
    },
    countryItem: {
        padding: 10,
    },
    card_view: {
        backgroundColor: colors.color_white,
        borderRadius: getHeightWidth(false, 4),
        marginTop: getHeightWidth(true, 10)

    },
    row: {
        height: getHeightWidth(true, 50),
        flexDirection: 'row',
        flex: 1,
        alignItems: 'center',
    },
    item_text: {
        fontFamily: fonts.Regular,
        fontSize: fontSize.px_18,
        fontWeight: fontWeight.weight_500,
        color: colors.color_blue_dialog_main_lable,
        marginLeft: getHeightWidth(false, 15)
      },
})