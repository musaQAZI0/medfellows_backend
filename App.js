import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LogBox, View, StatusBar, Platform } from "react-native";
import FlashMessage from "react-native-flash-message";
import DeviceInfo from "react-native-device-info";

let changeNavigationBarColor = null;
try {
  const navigationBarModule = require("react-native-navigation-bar-color");
  changeNavigationBarColor = navigationBarModule?.default || navigationBarModule;
} catch (error) {
  changeNavigationBarColor = null;
}

// MedFellows Utilities & Context
import { STACK, constants } from "./src/utils/constants";
import AppContext, { AppContextProvider } from "./src/utils/AppContext";
import * as session from "./src/utils/session";
import { apiPaths } from "./src/api/apiPath";
import authRequest from "./src/api/authRequest";
import { appDeviceType, getPlatform, printLog } from "./src/utils/utility";
import NotificationHandler from "./src/notification/NotificationHandler";

// MedFellows Screens
import OnBoardingScreen from "./src/ui/OnboardingScreen";
import AuthStack from "./src/navigation/AuthStack";
import ForgotPasswordPasswordScreen from "./src/ui/authentication/ForgotPasswordScreen";
import VerificationCodeScreen from "./src/ui/authentication/VerificationCodeScreen";
import CreateNewPasswordScreen from "./src/ui/authentication/CreateNewPasswordScreen";
import HomeScreenNew from "./src/ui/bottom_tabs/HomeScreenNew";
import ProfileScreen from "./src/ui/bottom_tabs/ProfileScreen";
import EditProfileScreen from "./src/ui/bottom_tabs/EditProfileScreen";
import NotificationAccessScreen from "./src/ui/NotificationAccessScreen";
import FeatureScreen1 from "./src/ui/features_details_screen/FeatureScreen1";
import WebViewScreen from "./src/components/WebViewScreen";
import WebViewScreenForDoc from "./src/components/WebViewScreenForDoc";
import QuizScreen from "./src/ui/quiz/QuizScreen";
import TrainingQuizScreen from "./src/ui/quiz/TrainingQuizScreen";
import CreateExamQuizScreen from "./src/ui/quiz/CreateExamQuizScreen";
import SingleQuesQuizScreen from "./src/ui/quiz/SingleQuesQuizScreen";
import TrainingSingleQuesQuizScreen from "./src/ui/quiz/TrainingSingleQuesQuizScreen";
import ExamResultScreen from "./src/ui/result/ExamResultScreen";
import TrainingExamResultScreen from "./src/ui/result/TrainingExamResultScreen";
import PaymentPlanScreen from "./src/ui/payment/PaymentPlanScreen";
import CartScreen from "./src/ui/cart/CartScreen";
import PaymentWebview from "./src/ui/payment/PaymentWebview";
import PaymentMethodScreen from "./src/ui/payment/PaymentMethodScreen";
import PaymentDoneScreen from "./src/ui/payment/PaymentDoneScreen";
import MembershipScreen from "./src/ui/bottom_tabs/MembershipScreen";
import ExamsScreen from "./src/ui/bottom_tabs/ExamsScreen";
import ExamsScreenNew from "./src/ui/bottom_tabs/ExamsScreenNew";
import ExamSummary from "./src/ui/bottom_tabs/ExamSummary";
import ExamCategoryScreen from "./src/ui/bottom_tabs/ExamCategoryScreenNew";
import SpecificExamCategoryScreen from "./src/ui/bottom_tabs/SpecificExamCategoryScreen";
import PracticeSessionScreen from "./src/ui/bottom_tabs/PracticeSessionScreen";
import TopicsLibraryScreen from "./src/ui/bottom_tabs/TopicsLibraryScreen";
import PremiumScreen from "./src/ui/bottom_tabs/PremiumScreen";
import QuestionOverviewScreen from "./src/ui/bottom_tabs/QuestionOverviewScreen";
import BookmarksScreen from "./src/ui/bottom_tabs/BookmarksScreen";
import ProgressScreen from "./src/ui/bottom_tabs/ProgressScreen";
import QuestionScreenNew from "./src/ui/bottom_tabs/QuestionScreenNew";
import ResultScreenNew from "./src/ui/bottom_tabs/ResultScreenNew";
// persistent component
import NavigationBar from "./src/ui/bottom_tabs/NavigationBar";

LogBox.ignoreAllLogs();
const Stack = createNativeStackNavigator();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#FFFFFF',
  },
};

const getUserInfo = () =>
  new Promise((resolve) => {
    session.getPrefData(session.SESSION_NAME.USER_INFO, (_resType, data) => resolve(data));
  });

const RootApp = () => {
  const { setIsSubscribeCheck } = useContext(AppContext);
  const [currentRoute, setCurrentRoute] = useState("");
  const [isBootReady, setIsBootReady] = useState(false);
  const [initialRoute, setInitialRoute] = useState(STACK.ONBOARDING);
  const navigationRef = useRef(null);

  const getActiveRouteName = (navState) => {
    if (!navState) return "";
    const route = navState.routes?.[navState.index];
    if (!route) return "";
    if (route.state) return getActiveRouteName(route.state);
    return route.name;
  };

  useEffect(() => {
    // Suppress legacy warnings
    console.ignoredYellowBox = ["Warning: Each", "Warning: Failed"];
    console.disableYellowBox = true;

    // FIX: Force Android System Navigation Bar to be white without Expo
    if (Platform.OS === "android" && typeof changeNavigationBarColor === "function") {
      try {
        // First param: Color, Second param: Light icons (true = dark icons on white bar)
        changeNavigationBarColor("#FFFFFF", true);
      } catch (e) {
        console.log("Navigation bar error:", e);
      }
    }

    (async () => {
      try {
        // Notifications + FCM token
        try {
          NotificationHandler.getFCMToken();
          NotificationHandler.handleNotification();
        } catch (e) {
          // Ignore if Firebase isn't configured for this build yet.
        }

        // Backend strings used by legacy screens (getStringMessage)
        try {
          const msgRes = await authRequest(apiPaths.GET_MESSAGES, { lang_id: 1 }, true, false);
          if (msgRes?.status === 1 && Array.isArray(msgRes?.result)) {
            constants.messageListArray = msgRes.result;
          }
        } catch (e) {
          // Non-fatal: app can still run with local STRINGS.
        }

        // Optional: subscription flag (used by some UI conditions)
        try {
          const deviceDetails = `${DeviceInfo.getModel()}, ${DeviceInfo.getBrand()}`;
          const verRes = await authRequest(
            apiPaths.CHECK_VERSION,
            {
              version: DeviceInfo.getVersion(),
              deviceType: Platform.OS === "android" ? appDeviceType.ANDROID : appDeviceType.IOS,
              deviceToken: constants.firebaseToken,
              deviceDetails: deviceDetails,
            },
            true,
            false,
          );
          const isSub = verRes?.result?.issubscription;
          if (typeof isSub !== "undefined") {
            setIsSubscribeCheck(isSub === 0 ? false : true);
          }
        } catch (e) {
          // Non-fatal.
        }

        const userInfo = await getUserInfo();
        setInitialRoute(userInfo ? STACK.HOME_SCREEN_NEW : STACK.ONBOARDING);
      } finally {
        setIsBootReady(true);
      }
    })();
  }, [setIsSubscribeCheck]);

  const shouldShowNavBar = () => {
    const visibleRoutes = [
      STACK.HOME_SCREEN_NEW,
      STACK.PROFILE_SCREEN,
      STACK.MEMBERSHIP,
      STACK.EXAM_SCREEN_NEW,
      STACK.EXAM_CATEGORY_SCREEN,
      STACK.SPECIFIC_EXAM_CATEGORY_SCREEN,
      STACK.PRACTICE_SESSION_SCREEN,
      STACK.TOPICS_LIBRARY_SCREEN,
      STACK.QUESTION_OVERVIEW_SCREEN,
      STACK.QUESTION_SCREEN_NEW,
      STACK.RESULT_SCREEN_NEW,
    ];
    return visibleRoutes.includes(currentRoute);
  };

  if (!isBootReady) {
    return <View style={{ flex: 1, backgroundColor: "#FFFFFF" }} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <NavigationContainer
        ref={navigationRef}
        theme={MyTheme}
        onReady={() => {
          const rootState = navigationRef.current?.getRootState?.();
          const routeName = getActiveRouteName(rootState);
          setCurrentRoute(routeName);
        }}
        onStateChange={(state) => {
          if (!state) return;
          const routeName = getActiveRouteName(state);
          setCurrentRoute(routeName);
        }}
      >
        <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
          <Stack.Navigator
            detachInactiveScreens={true}
            screenOptions={{
              headerShown: false,
              presentation: "card",
              contentStyle: { backgroundColor: "#FFFFFF" },
            }}
            initialRouteName={initialRoute}
          >
            <Stack.Screen name={STACK.PROGRESS_SCREEN} component={ProgressScreen} />
            <Stack.Screen name={STACK.RESULT_SCREEN_NEW} component={ResultScreenNew} />
            <Stack.Screen name={STACK.ONBOARDING} component={OnBoardingScreen} />
            <Stack.Screen name={STACK.BOOKMARKS_SCREEN} component={BookmarksScreen} />
            <Stack.Screen name={STACK.AUTH_STACK} component={AuthStack} />
            <Stack.Screen name={STACK.EXAM_SCREEN_NEW} component={ExamsScreenNew} />
            <Stack.Screen name={STACK.SPECIFIC_EXAM_CATEGORY_SCREEN} component={SpecificExamCategoryScreen} />
            <Stack.Screen name={STACK.EXAM_CATEGORY_SCREEN} component={ExamCategoryScreen} />
            <Stack.Screen name={STACK.PREMIUM_SCREEN} component={PremiumScreen} />
            <Stack.Screen name={STACK.TOPICS_LIBRARY_SCREEN} component={TopicsLibraryScreen} />
            <Stack.Screen name={STACK.QUESTION_OVERVIEW_SCREEN} component={QuestionOverviewScreen} />
            <Stack.Screen name={STACK.QUESTION_SCREEN_NEW} component={QuestionScreenNew} />
            <Stack.Screen name={STACK.FORGOT_PASSWORD_SCREEN} component={ForgotPasswordPasswordScreen} />
            <Stack.Screen name={STACK.VERIFICATION_CODE_SCREEN} component={VerificationCodeScreen} />
            <Stack.Screen name={STACK.CREATE_NEW_PASSWORD_SCREEN} component={CreateNewPasswordScreen} />
            <Stack.Screen name={STACK.HOME_SCREEN_NEW} component={HomeScreenNew} />
            <Stack.Screen name={STACK.PROFILE_SCREEN} component={ProfileScreen} />
            <Stack.Screen name={STACK.EDIT_PROFILE_SCREEN} component={EditProfileScreen} />
            <Stack.Screen name={STACK.PRACTICE_SESSION_SCREEN} component={PracticeSessionScreen} />
            <Stack.Screen name={STACK.NOTIFICATION_ACCESS_SCREEN} component={NotificationAccessScreen} />
            <Stack.Screen name={STACK.FEATURE_SCREEN_1} component={FeatureScreen1} />
            <Stack.Screen name={STACK.WEBVIEW} component={WebViewScreen} />
            <Stack.Screen name={STACK.WEBVIEW_DOC} component={WebViewScreenForDoc} />
            <Stack.Screen name={STACK.QUIZ} component={QuizScreen} options={{ gestureEnabled: false }} />
            <Stack.Screen name={STACK.TRAINING_QUIZ_SCREEN} component={TrainingQuizScreen} options={{ gestureEnabled: false }} />
            <Stack.Screen name={STACK.CREATE_EXAM_QUIZ_SCREEN} component={CreateExamQuizScreen} options={{ gestureEnabled: false }} />
            <Stack.Screen name={STACK.HOME_SINGLE_QUES_QUIZ_SCREEN} component={SingleQuesQuizScreen} />
            <Stack.Screen name={STACK.TRAINING_SINGLE_QUES_QUIZ_SCREEN} component={TrainingSingleQuesQuizScreen} />
            <Stack.Screen name={STACK.EXAM_RESULT} component={ExamResultScreen} />
            <Stack.Screen name={STACK.TRAINING_EXAM_RESULT_SCREEN} component={TrainingExamResultScreen} />
            <Stack.Screen name={STACK.PAYMENT_PLAN} component={PaymentPlanScreen} />
            <Stack.Screen name={STACK.CART} component={CartScreen} />
            <Stack.Screen name={STACK.PAYMENT_WEBVIEW} component={PaymentWebview} />
            <Stack.Screen name={STACK.PAYMENT_METHOD} component={PaymentMethodScreen} />
            <Stack.Screen name={STACK.PAYMENT_DONE} component={PaymentDoneScreen} />
            <Stack.Screen name={STACK.MEMBERSHIP} component={MembershipScreen} />
            <Stack.Screen name={STACK.EXAM_SCREEN} component={ExamsScreen} />
            <Stack.Screen name={STACK.EXAM_SUMMARY} component={ExamSummary} />
          </Stack.Navigator>

          {shouldShowNavBar() && <NavigationBar />}
        </View>
      </NavigationContainer>

      <FlashMessage position="top" />
    </View>
  );
};

const App = () => (
  <AppContextProvider>
    <RootApp />
  </AppContextProvider>
);

export default App;
