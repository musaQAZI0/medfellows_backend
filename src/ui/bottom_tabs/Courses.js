import React, { useState } from "react";
import { SafeAreaView } from "react-native";
import Loader from "../../components/Loader";
import WebView from "react-native-webview";
import { apiPaths } from "../../api/apiPath";
// Import STRINGS
import { STRINGS } from "../../utils/strings";

const Courses = ({ navigation }) => {
    const [isRefreshing, setIsRefreshing] = useState(false);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            {/* Header odkomentowany i zlokalizowany */}
            {/* <Header
                heading={STRINGS.COURSES_TITLE}
                isShowBackButton={true}
                onBack={() => navigation.goBack()}
            /> */}

            <Loader isVisible={isRefreshing} />

            <WebView
                source={{ uri: apiPaths.COURCE_URL }}
                onLoadStart={() => setIsRefreshing(true)}
                onLoadProgress={() => setIsRefreshing(false)}
                onLoadEnd={() => setIsRefreshing(false)}
            />
        </SafeAreaView>
    );
}

export default Courses;