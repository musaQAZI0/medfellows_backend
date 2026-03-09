import {View, Text, SafeAreaView} from 'react-native';
import React, { useEffect, useState } from 'react';
import WebView from 'react-native-webview';
import * as session from "../utils/session"
import Loader from "./Loader";
import HeaderForWebView from "./Header";
import { commonString } from '../utils/commonStrings';
import { useRoute } from '@react-navigation/native';
import { printLog } from '../utils/utility';
const WebViewScreenForDoc = ({navigation}) => {
    const route = useRoute()
  const [url, setURL] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    getBannerUrl();
  },[])

  const getBannerUrl = () =>{
    setIsRefreshing(true);
    setURL(route.params.url)
  }
  return (
    <SafeAreaView style={{flex: 1}}>
      <HeaderForWebView 
        isShowBackButton={true}
        onBack={() => navigation.goBack()}
      />
     <Loader isVisible={isRefreshing}/>
      <WebView source={{
        uri: `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}` 
    }} onLoadStart={()=> setIsRefreshing(true)} onLoadProgress={()=> setIsRefreshing(true)} onLoadEnd={()=> setIsRefreshing(false)}/>
    </SafeAreaView>
  );
};

export default WebViewScreenForDoc;
