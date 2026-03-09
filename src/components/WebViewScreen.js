import {View, Text, SafeAreaView} from 'react-native';
import React, { useEffect, useState } from 'react';
import WebView from 'react-native-webview';
import * as session from "../utils/session"
import Loader from "./Loader";
import HeaderForWebView from "./Header";
import { commonString } from '../utils/commonStrings';

const WebViewScreen = ({navigation}) => {

  const [bannerUrl, setBannerUrl] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    getBannerUrl();
  },[])

  const getBannerUrl = () =>{
    setIsRefreshing(true);
    session.getPrefData(session.SESSION_NAME.BANNER_DETAILS, (resType,data) =>{
      if(data){
        setBannerUrl(data[0].bannerUrl)
        setIsRefreshing(false);
      }
    })
  }
  return (
    <SafeAreaView style={{flex: 1}}>
      <HeaderForWebView 
        isShowBackButton={true}
        onBack={() => navigation.goBack()}
      />
     <Loader isVisible={isRefreshing}/>
      <WebView source={{uri: bannerUrl}} onLoadStart={()=> setIsRefreshing(true)} onLoadProgress={()=> setIsRefreshing(true)} onLoadEnd={()=> setIsRefreshing(false)}/>
    </SafeAreaView>
  );
};

export default WebViewScreen;
