import React, { useState } from "react";
import { SafeAreaView, Text, View } from "react-native";
import { colors, fontSize, fonts } from "../../utils/theme";
import { getStringMessage } from "../../utils/utility";
import commonStyle from '../../styles/commonStyles'
import Header from "../../components/Header";
import Loader from "../../components/Loader";
import WebView from "react-native-webview";
import { apiPaths } from "../../api/apiPath";
import { commonString } from "../../utils/commonStrings";

const ContactUs = ({navigation, route}) => {

    const [isRefreshing, setIsRefreshing] = useState(false);

    return (
        <SafeAreaView style={{flex: 1}}>
            <Header
                heading={getStringMessage('lbl_contact_us')}
                isShowBackButton={true}
                onBack={() => navigation.goBack()}
            />
            <Loader isVisible={isRefreshing}/>
            <WebView
                source={{uri: apiPaths.CONTACT_US}}
                onLoadStart={()=> setIsRefreshing(true)}
                onLoadProgress={()=> setIsRefreshing(false)}
                onLoadEnd={()=> setIsRefreshing(false)}
                // onMessage={(event)=> {
                //     console.log( "On Message : ", event.nativeEvent.data)
                //     let response = JSON.parse(event.nativeEvent.data)
                //     if (response.success === '1') {
                //         session.setPrefData(session.SESSION_NAME.CART_ITEMS, null, (resType, res) => {})
                //         navigation.reset({
                //             index: 0,
                //             routes: [{ name: "BottomTab" }]
                //         })
                //     }
                // }}
            />
        </SafeAreaView>
    );
}

export default ContactUs;