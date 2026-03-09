import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, View } from "react-native";
import { colors, fontSize, fonts } from "../../utils/theme";
import { getStringMessage, printLog } from "../../utils/utility";
import commonStyle from '../../styles/commonStyles'
import Header from "../../components/Header";
import Loader from "../../components/Loader";
import WebView from "react-native-webview";
import { apiPaths } from "../../api/apiPath";
import { commonString } from "../../utils/commonStrings";
import * as session from '../../utils/session'

const ChangePasswordScreen = ({navigation, route}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [url, setUrl] = useState('');

  useEffect(() => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (resType, response) => {
        printLog('userInfoo--->', response, true);
        // setUserInfo(response);

        setUrl(`${apiPaths.CHANGE_PASSOWRD}${response.id}`)
        printLog(`ChangePwd URL : ${apiPaths.CHANGE_PASSOWRD}${response.id}`)
      },
    );
  },[])

    return (
        <SafeAreaView style={{flex: 1}}>
            <Header
                heading={getStringMessage('lbl_change_password')}
                isShowBackButton={true}
                onBack={() => navigation.goBack()}
            />
            <Loader isVisible={isRefreshing}/>
            <WebView
                source={{uri: url != '' ? url : ''}}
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
};

export default ChangePasswordScreen;
