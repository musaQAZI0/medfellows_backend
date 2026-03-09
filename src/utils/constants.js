const constants = {
  isLogVisible: true,
  messageListArray: [],
  google: 'Google',
  facebook: 'Facebook',
  app: 'App',
  apple: 'Apple',
  firebaseToken: '',
  facebookAppID : '1487787928812835',
  mobileNumMaxLength : 12,
  mobileNumMinLength : 9,
  isShowMembership : false
};

const STACK = {
//  LANGUAGE_SELECTION : 'LanguageSelection',
  ONBOARDING: 'Onboarding',
  AUTH_STACK : 'Auth',
  EXAM_SCREEN_NEW : 'ExamsScreenNew',
  EXAM_CATEGORY_SCREEN : 'ExamCategoryScreen',
  SPECIFIC_EXAM_CATEGORY_SCREEN : 'SpecificExamCategoryScreen',
  PRACTICE_SESSION_SCREEN: 'PracticeSessionScreen',
    TOPICS_LIBRARY_SCREEN : 'TopicsLibraryScreen',
  HOME_SCREEN_NEW: 'HomeScreenNew',
  FORGOT_PASSWORD_SCREEN: 'ForgotPasswordScreen',
  VERIFICATION_CODE_SCREEN: 'VerificationCodeScreen',
    PREMIUM_SCREEN: 'PremiumScreen',
    QUESTION_OVERVIEW_SCREEN : 'QuestionOverviewScreen',
    BOOKMARKS_SCREEN : 'BookmarksScreen',
    PROGRESS_SCREEN : 'ProgressScreen',
    QUESTION_SCREEN_NEW : 'QuestionScreenNew',
    RESULT_SCREEN_NEW : 'ResultScreenNew',
  FEATURE_SCREEN_1: 'FeatureScreen1',
  EDIT_PROFILE_SCREEN: 'EditProfileScreen',
  NAV_BAR: 'NavigationBar',
  CREATE_NEW_PASSWORD_SCREEN: 'CreateNewPasswordScreen',
  NOTIFICATION_ACCESS_SCREEN: 'NotificationAccessScreen',
  WEBVIEW : 'Webview',
  WEBVIEW_DOC : 'WebViewScreenForDoc',
  QUIZ : 'Quiz',
  TRAINING_QUIZ_SCREEN : 'TrainingQuizScreen',
  CREATE_EXAM_QUIZ_SCREEN : 'CreateExamQuizScreen',
  EXAM_RESULT : 'ExamResult',
  TRAINING_EXAM_RESULT_SCREEN : 'TrainingExamResultScreen',
  PAYMENT_PLAN : 'PaymentPlan',
  CART : 'Cart',
  PAYMENT_WEBVIEW : 'PaymentWebview',
  PAYMENT_METHOD : 'Payment Method',
  PAYMENT_DONE : 'Payment Done',
  MEMBERSHIP : 'Membership',
  EXAM_SCREEN : 'Exams',
  EXAM_SUMMARY : 'ExamSummary',

  LOGIN_SCREEN : 'SignIn',
  REGISTER_SCREEN : 'SignUpScreen',

  BOTTOM_TAB : 'BottomTab',
  HOME_STACK : 'HomeStack',
  COURSES : 'Courses',
  CREATE_EXAM_STACK : 'CreateExamStack',
  TRAINING_STACK : 'TrainingStack',
  PROFILE_STACK : 'ProfileStack',

  HOME_SCREEN : 'Home',
  HOME_SUBJECTS : 'Subjects',
  HOME_TOPICS : 'Topics',
  HOME_QUESTION_SCREEN : 'QuestionsScreen',
  HOME_TOPIC_QUESTION_SEARCH : 'TopicQuestionsSearch',
  HOME_SINGLE_QUES_QUIZ_SCREEN : 'SingleQuesQuizScreen',

  PROFILE_SCREEN : 'Profile',
  EDIT_PROFILE : 'EditProfile',
  CHANGE_PASSWORD : 'ChangePassword',
  CONTACT_US : 'ContactUs',

  CREATE_EXAM_SCREEN : 'Create Exam',

  TRAINING_SCREEN : 'Training',
  TRAINING_SUBJECTS : 'TrainingSubjects',
  TRAINING_TOPICS : 'TrainingTopics',
  TRAINING_QUESTION : 'TrainingQuestionsScreen',
  TRAINING_TOPIC_QUESTION_SEARCH : 'TopicQuestionsSearch',
  TRAINING_SINGLE_QUES_QUIZ_SCREEN : 'TrainingSingleQuesQuizScreen',

};

export const currencySign = {
  POUND: '£',
  DOLLAR: '$',
  PLN : 'zł'
}

export {constants, STACK};
