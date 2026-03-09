//import {View, Text, Image, Platform} from 'react-native';
//import React, { useContext, useEffect } from 'react';
//import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
//import ProfileScreen from '../ui/bottom_tabs/ProfileScreen';
//import AboutUsScreen from '../ui/bottom_tabs/AboutUsScreen';
//import CategoriesScreen from '../ui/bottom_tabs/CategoriesScreen';
//import NewTestScreen from '../ui/bottom_tabs/NewTestScreen';
//import imagePath from '../utils/imagePath';
//import {getHeightWidth, getStringMessage, printLog} from '../utils/utility';
//import {colors} from '../utils/theme';
//import {commonString} from '../utils/commonStrings';
//import styles from '../styles/bottomTabStyle';
//import {createNativeStackNavigator} from '@react-navigation/native-stack';
//import HomeScreen from "../ui/bottom_tabs/HomeScreen";
//import SubjectsScreen from "../ui/bottom_tabs/SubjectsScreen";
//import TopicsScreen from "../ui/bottom_tabs/TopicsScreen";
//import CreateExamScreen from "../ui/bottom_tabs/CreateExamScreen";
//import MembershipScreen from "../ui/bottom_tabs/MembershipScreen";
//import ExamResultScreen from "../ui/result/ExamResultScreen";
//import TrainingScreen from "../ui/bottom_tabs/TrainingScreen";
//import TrainingSubjectsScreen from "../ui/bottom_tabs/TrainingSubjectsScreen";
//import TrainingTopicScreen from "../ui/bottom_tabs/TrainingTopicScreen";
//import { useRoute } from "@react-navigation/native";
//import EditProfileScreen from "../ui/bottom_tabs/EditProfileScreen";
//import ChangePasswordScreen from "../ui/bottom_tabs/ChangePasswordScreen";
//import TrainingQuizScreen from '../ui/quiz/TrainingQuizScreen';
//import TrainingExamResultScreen from '../ui/result/TrainingExamResultScreen';
//import Courses from '../ui/bottom_tabs/Courses';
//import ContactUs from '../ui/bottom_tabs/ContactUs';
//import QuestionsScreen from '../ui/bottom_tabs/QuestionsScreen';
//import TrainingQuestionsScreen from '../ui/bottom_tabs/TrainingQuestionsScreen';
//import { constants, STACK } from '../utils/constants';
//import TopicQuestionsSearch from '../ui/bottom_tabs/TopicQuestionsSearch';
//import TrainingTopicQuestionsSearch from '../ui/bottom_tabs/TrainingTopicQuestionsSearch';
//import AppContext from '../utils/AppContext';
//
//const Tab = createBottomTabNavigator();
//const Stack = createNativeStackNavigator();
//
//function HomeStack() {
//  return (
//    <Stack.Navigator
//      initialRouteName={getStringMessage('tab_lbl_home')}
//      screenOptions={{
//        headerShown: false,
//        title : getStringMessage('tab_lbl_home'),
//        headerTitleStyle : colors.light_white_font_color
//      }}
//
//    >
//      <Stack.Screen name={STACK.HOME_SCREEN} component={HomeScreen} />
//      <Stack.Screen name={STACK.HOME_SUBJECTS} component={SubjectsScreen} />
//      <Stack.Screen name={STACK.HOME_TOPICS} component={TopicsScreen} />
//      <Stack.Screen name={STACK.HOME_QUESTION_SCREEN} component={QuestionsScreen}/>
//      <Stack.Screen name={STACK.HOME_TOPIC_QUESTION_SEARCH} component={TopicQuestionsSearch}/>
//
//    </Stack.Navigator>
//  );
//}
//
//function ProfileStack(){
//  return(
//    <Stack.Navigator
//      screenOptions={{headerShown: false}}
//      initialRouteName={STACK.PROFILE_SCREEN}>
//      <Stack.Screen name={STACK.PROFILE_SCREEN} component={ProfileScreen} />
//      <Stack.Screen name={STACK.EDIT_PROFILE} component={EditProfileScreen} />
//      <Stack.Screen name={STACK.CHANGE_PASSWORD} component={ChangePasswordScreen} />
//      <Stack.Screen name={STACK.CONTACT_US} component={ContactUs} />
//    </Stack.Navigator>
//  )
//}
//
//
//function CreateExamStack() {
//  return(
//    <Stack.Navigator
//      screenOptions={{headerShown: false}}
//      initialRouteName={STACK.CREATE_EXAM_SCREEN}>
//      <Stack.Screen name={STACK.CREATE_EXAM_SCREEN} component={CreateExamScreen} />
//      <Stack.Screen name={STACK.EXAM_RESULT} component={ExamResultScreen} />
//    </Stack.Navigator>
//  )
//}
//
//function TrainingStack() {
//  return (
//    <Stack.Navigator
//      screenOptions={{headerShown: false}}
//      initialRouteName={STACK.TRAINING_SCREEN}>
//      <Stack.Screen name={STACK.TRAINING_SCREEN} component={TrainingScreen} />
//      <Stack.Screen name={STACK.TRAINING_SUBJECTS} component={TrainingSubjectsScreen} />
//      <Stack.Screen name={STACK.TRAINING_TOPICS} component={TrainingTopicScreen} />
//      <Stack.Screen name={STACK.TRAINING_QUESTION} component={TrainingQuestionsScreen} />
//      <Stack.Screen name={STACK.TRAINING_TOPIC_QUESTION_SEARCH} component={TrainingTopicQuestionsSearch} />
//
//    </Stack.Navigator>
//  );
//}
//// gestureEnabled: false,
//const BottomNavigationBar = () => {
//
//  const {isSubscribeCheck} = useContext(AppContext);
//
//  return (
//    <Tab.Navigator
//      initialRouteName={getStringMessage('tab_lbl_home')}
//      screenOptions={{
//        tabBarActiveTintColor: colors.dark_blue,
//        tabBarInactiveTintColor: colors.light_white_font_color,
//        headerShown: false,
//        tabBarStyle: styles.tab_bar_style,
//        tabBarHideOnKeyboard: true
//      }}
//    >
//      <Tab.Screen
//        name={STACK.HOME_STACK}
//        component={HomeStack}
//        options={{
//          tabBarLabel : getStringMessage('tab_lbl_home'),
//          tabBarLabelStyle : styles.tabbarActiveLabelStyle,
//          tabBarIcon: ({focused}) => (
//              <Image
//                source={imagePath.ic_home}
//                style={[styles.st_home, {tintColor: focused ? colors.dark_blue : colors.light_white_font_color}]}
//                resizeMode='contain'
//              />
//          ),
//        }}
//      />
//      {
//        // constants.isShowMembership ?
//        isSubscribeCheck ?
//        <Tab.Screen
//          name={STACK.COURSES}
//          component={Courses}
//          options={{
//            tabBarLabel : getStringMessage('tab_lable_courses'),
//            tabBarLabelStyle : styles.tabbarActiveLabelStyle,
//            tabBarIcon: ({focused}) => (
//                <Image
//                  source={imagePath.ic_about_us}
//                  style={[styles.st_tab_icon, {tintColor: focused ? colors.dark_blue : colors.light_white_font_color}]
//                  }
//                  resizeMode="contain"
//                />
//            ),
//          }}
//        />
//        :
//        null
//      }
//
//      <Tab.Screen
//        name={STACK.CREATE_EXAM_STACK}
//        component={CreateExamStack}
//        options={{
//          tabBarLabel : getStringMessage('tab_lable_create_exam'),
//          tabBarLabelStyle : styles.tabbarActiveLabelStyle,
//          tabBarIcon: ({focused}) => (
//            <Image
//              source={imagePath.ic_new_test}
//              style={[styles.create_tab_icon, {tintColor: focused ? colors.dark_blue : colors.light_white_font_color}]}
//              resizeMode="contain"
//            />
//          ),
//        }}
//      />
//      <Tab.Screen
//        name={STACK.TRAINING_STACK}
//        component={TrainingStack}
//        options={{
//          tabBarLabel : getStringMessage('tab_lable_training'),
//          tabBarLabelStyle : styles.tabbarActiveLabelStyle,
//          tabBarIcon: ({focused}) => (
//            <Image
//                source={imagePath.ic_category}
//                style={[styles.st_tab_icon, {tintColor: focused ? colors.dark_blue : colors.light_white_font_color}]}
//                resizeMode="contain"
//              />
//          ),
//        }}
//      />
//      <Tab.Screen
//        name={STACK.PROFILE_STACK}
//        component={ProfileStack}
//        options={{
//          tabBarLabel : getStringMessage('tab_lable_profile'),
//          tabBarLabelStyle : styles.tabbarActiveLabelStyle,
//          tabBarIcon: ({focused}) => (
//            <Image
//                source={imagePath.ic_profile}
//                style={
//                  focused
//                    ? [styles.st_tab_icon, {tintColor: colors.dark_blue}]
//                    : styles.st_tab_icon
//                }
//                resizeMode="contain"
//              />
//          ),
//        }}
//      />
//    </Tab.Navigator>
//  );
//};
//
//export default BottomNavigationBar;
