export const baseURL = 'https://magnificent-cat-production-de83.up.railway.app/' //Railway Backend
// export const baseURL = 'https://medfellows.app/' //OVH Backend (Old)
// export const baseURL = 'https://medfellows.mobilegiz.com/' // Demo URL

export const apiPaths ={
 
  BASEURL: `${baseURL}api/`,

  COURCE_URL : 'https://medfellows.pl/',
  CHANGE_PASSOWRD : `${baseURL}changePassword/`,
  CONTACT_US : `${baseURL}contact_us_customer`,
  TERMS_CONDITION : `${baseURL}document/2.pdf`,
  CONSENT_MARKETING : `${baseURL}document/3.pdf`,

  REGISTER : 'customer/register',
  LOGIN : 'customer/login',
  CHECK_VERSION : 'checkversion',
  DASHBOARD_SUBJECTS: 'dashboardSubject',
  TRAINING_SUBJECTS: 'trainingSubjectsList',
  GET_MESSAGES: 'getMessages',
  DASHBOARD_CATEGORY: 'dashboardCategory',
  TRAINING_CATEGORY: 'trainingCategoryList',
  BANNER_LIST: 'bannerList',
  DELETE_USER: 'customer/deleteUser',
  TOPICS: 'topics',
  PROFILE_UPDATE: 'customer/profileUpdate',
  QUESTIONS: 'questions',
  LIST_QUESTIONS: 'listQuestion',
  CREATE_COMMENTS: 'createComments',
  GET_COMMENTS: 'getComments',
  GET_COMMENTS_COUNT: 'getCommentsCount',
  GET_ALL_COMMENTS: 'getAllComments',
  DELETE_COMMENTS: 'deleteComment',
  CREATE_EXAM: 'customer/createexam',
  GET_EXAM: 'customer/getexam',
  GET_EXAM_BY_ID : 'customer/exam/',
  FORGOT_PASSWORD: 'customer/forgotPassword',
  CHANGE_PASSWORD: 'customer/changePassword',
  GET_PLAN_LIST : 'customer/subject/',
  PURCHASE_PLAN : 'customer/customerPurchase',
  CATEGORY : 'customer/getcategory',
  SUBJECTS : 'customer/category',
  EXAM_TOPICS : 'customer/category/subject',
  EXAM_SUBMIT : 'customer/examsubmit',
  GET_MEMBERSHIP : 'customer/customerPlanHistory',
  QUESTION_SEARCH : 'customer/search',
  TOPIC_ALL_QUESTION_SEARCH : 'customer/allsearch',
  EXAM_SUMMARY : 'customer/examsummary',
  FOCUS_AREAS : 'customer/focusareas',
  PERFORMANCE_STATS : 'customer/performance',
  BOOKMARKS : 'customer/bookmarks',
  BOOKMARK_ADD : 'customer/bookmarks/add',
  BOOKMARK_REMOVE : 'customer/bookmarks/remove'





}