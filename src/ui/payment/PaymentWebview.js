import {View, Text, SafeAreaView} from 'react-native';
import React, { useEffect, useState } from 'react';
import WebView from 'react-native-webview';
import Header from '../../components/Header';
import Loader from '../../components/Loader';
import { getStringMessage, printLog } from '../../utils/utility';
import * as session from '../../utils/session';
import { commonString } from '../../utils/commonStrings';
import { STACK } from '../../utils/constants';

const PaymentWebview = ({navigation, route}) => {

  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {


  },[])

  return (
    <SafeAreaView style={{flex: 1}}>
      {/* <Header 
        isShowBackButton={true}
        heading={getStringMessage('lblPurchasePlan')}
        onBack={() => navigation.goBack()}
      /> */}
     <Loader isVisible={isRefreshing}/>
      <WebView 
        source={{uri: route.params.webviewURL}} 
        // source={{uri: 'https://medfellows.mobilegiz.com/payment/success'}} 
        onLoadStart={()=> setIsRefreshing(true)} 
        onLoadProgress={()=> setIsRefreshing(false)} 
        onLoadEnd={()=> setIsRefreshing(false)}
        onMessage={(event)=> {
            console.log( "On Message : ", event.nativeEvent.data)
            let response = JSON.parse(event.nativeEvent.data)
            if (response.success === '1') {
                session.setPrefData(session.SESSION_NAME.CART_ITEMS, null, (resType, res) => {})
                navigation.reset({
                    index: 0,
                    routes: [{ name: STACK.BOTTOM_TAB }]
                })
            }
        }}
    />
    </SafeAreaView>
  );
};

export default PaymentWebview;
