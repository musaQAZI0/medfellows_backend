import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  FlatList,
  ScrollView,
  PanResponder,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {colors, fontSize, fonts} from '../utils/theme';
import {getConvertedDate, getHeightWidth, getStringMessage, showAlert} from '../utils/utility';
import imagePath from '../utils/imagePath';
import commonStyle from '../styles/commonStyles';
import authRequest from '../api/authRequest';
import {apiPaths} from '../api/apiPath';
import {printLog} from '../utils/utility';
import {widthPercentageToDP} from '../utils/ResponsiveScreen';
import styles from '../styles/dialogCommentStyle';
import Loader from './Loader';

const DialogComment = ({
  isVisible,
  onClose,
  data,
  onPress,
  onChange,
  value,
  onReply,
  onGetComment,
  userID,
  userInfo,
  showReplyView,
  isLoading 
}) => {
  const [commentId, setCommentId] = useState(0);
  const [selectedItemIndex, setSelectedItemIndex] = useState(null);

  const [selectedItemReply , setSelectedItemReply] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
 
  const menuRefs = useRef([]);
  // const [dialogPosition, setDialogPosition] = useState({x: 0, y: 0});

  useEffect(() => {
    printLog("Dialogggggggg", showReplyView, true)
    showReplyView == false && setSelectedItemReply(null)
  },[showReplyView])

  const handleMenuPress = index => {
    setSelectedItemIndex(index);
    // menuRefs.current[index].measureInWindow((x, y) => {
    //   setDialogPosition({x, y});
    // });
  };

  const toggleBottomSheet = () => {
    onClose();
  };

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderRelease: (e, gestureState) => {
        if (gestureState.dy > 50) {
          toggleBottomSheet();
        }
      },
      onShouldBlockNativeResponder: () => true,
    }),
  ).current;

  const deleteComments = ({commentId}) => {
    setIsRefreshing(true);
    const postBody = {
      commentId: commentId,
    };
    printLog('deleteCommentApiRequest--->', postBody, true);
    authRequest(apiPaths.DELETE_COMMENTS, postBody, true, false)
      .then(response => {
        printLog('deleteCommentsResponse--->', response.result);
        if (response.status === 1) {
          showAlert(true, response.message);
          setSelectedItemIndex(null);
          onGetComment();
        } else {
          showAlert(false, response.message);
          setSelectedItemIndex(null);
        }
        setIsRefreshing(false);
      }).catch(e => {
        setIsRefreshing(false);
        console.log(e.message);
    })
  };

  const renderDeleteDialog = index => {
    return (
      <DialogDeleteComment
        isVisible={selectedItemIndex === index}
        onClose={() => setSelectedItemIndex(null)}
        onPress={() => {
          deleteComments({commentId: commentId});
        }}
        // dialogPosition={dialogPosition}
      />
    );
  };

  function renderCommentItem({item, index}) {
    // const sortedArray = data.slice().sort((a, b) => a.parentId - b.parentId);
    // printLog('SORTED ARRAY', sortedArray, true);
    // const secondSort = sortedArray.slice().sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    // printLog('SORTEDTime ARRAY', secondSort, true);

    // let shouldRenderDivider = null;
    // let isSubChild = false;
    // // let nextItem = data[index + 1];

    // if (item.child_comments.length > 0) {
    //   shouldRenderDivider = false;
    //   isSubChild = true
    // } else {
    //   shouldRenderDivider = true;
    // }

    return (
      <View
        key={index}
        style={[
          commonStyle.marginHorizontal,
          {marginTop: getHeightWidth(true, 20)},
        ]}>

          {/* Profile Photo, username, menu option */}
          <View style={[styles.row, {}]}>
            <Image
              style={styles.image_profile}
              source={item.customer?.photo_image_url ? {uri: item.customer?.photo_image_url} : imagePath.ic_user}
              resizeMode="contain"
            />
            <View style={styles.column}>
              <Text style={styles.text_name}>{item?.customer?.name}</Text>
              <Text style={styles.text_online_duration}>{getConvertedDate(item?.created_at)}</Text>
            </View>
            {
              userID == item?.customer?.id 
                ?
                <View style = {{flex : 1}}>
                  <TouchableOpacity
                    style={{
                      alignItems: 'flex-end',
                      justifyContent: 'flex-end',
                      flex: 1,
                    }}
                    onPress={() => {
                      if (selectedItemIndex === item.id) {
                        setSelectedItemIndex(null)
                      } else {
                        setCommentId(item.id);
                      // setSelectedItemIndex(index);
                        handleMenuPress(item.id);
                      }
                      
                    }}
                    // ref={ref => (menuRefs.current[index] = ref)}
                  >
                    <Image
                      style={styles.image_menu}
                      source={imagePath.ic_menu}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>

                  {renderDeleteDialog(item.id)}
                </View>
              
                :
                null
            }
          </View>

          <Text style={styles.text_comment}>{item?.comment}</Text>

          {/* Reply Button */}
          <TouchableOpacity
            style={{
              justifyContent: 'flex-end',
              flex: 1,
              alignItems: 'flex-end',
            }}
            onPress={() => 
              {
                setSelectedItemReply(item)
                onReply(item)
              }
            }>
            <Text style={[styles.text_reply, {
              // paddingBottom: item.child_comments.length <= 0 ? getHeightWidth(true, 10) : 0,
            }]}>
              {getStringMessage('lbl_reply')}
            </Text>
          </TouchableOpacity>

          {/* {item.child_comments.length <= 0 && <View style={styles.horizontal_divider} />} */}

          {/* Child Objects */}
          {
            item.child_comments.length > 0 && 
            item.child_comments.map((itemChild, indexChild) => {
              return(
                <View key={indexChild}>

                  {/* Left Divider */}
                  <View
                    style={{
                      position: 'absolute',
                      height: '100%',
                      width: 1,
                      backgroundColor: colors.gray_divider,
                      marginStart: widthPercentageToDP(5),
                    }}
                  />
                  <View style = {{
                    marginLeft: getHeightWidth(false, 50), 
                    marginTop : indexChild != 0 ? getHeightWidth(true, 21) : 0,
                  }}>

                    {/* Profile Photo, username, menu option */}
                    <View style={[styles.row, {}]}>
                      <Image
                        style={styles.image_profile}
                        source={itemChild.customer?.photo_image_url ? {uri: itemChild.customer?.photo_image_url} : imagePath.ic_user}
                        resizeMode="contain"
                      />
                      <View style={styles.column}>
                        <Text style={styles.text_name}>{itemChild?.customer?.name}</Text>
                        <Text style={styles.text_online_duration}>{getConvertedDate(itemChild?.created_at)}</Text>
                      </View>
                      {
                        userID == itemChild?.customer?.id 
                          ?
                          <View style = {{flex : 1}}>
                            <TouchableOpacity
                              style={{
                                alignItems: 'flex-end',
                                justifyContent: 'flex-end',
                                flex: 1,
                              }}
                              onPress={() => {
                                if (selectedItemIndex === itemChild.id) {
                                  setSelectedItemIndex(null)
                                } else {
                                  setCommentId(itemChild.id);
                                // setSelectedItemIndex(index);
                                  handleMenuPress(itemChild.id);
                                }
                                
                              }}
                              // ref={ref => (menuRefs.current[index] = ref)}
                              >
                              <Image
                                style={styles.image_menu}
                                source={imagePath.ic_menu}
                                resizeMode="contain"
                              />
                            </TouchableOpacity>

                            {renderDeleteDialog(itemChild.id)}
                          </View>
                        
                          :
                          null
                      }
                    </View>

                    <Text style={styles.text_comment}>{itemChild?.comment}</Text>

                    {/* Reply Button */}
                    <TouchableOpacity
                      style={{
                        justifyContent: 'flex-end',
                        flex: 1,
                        alignItems: 'flex-end',
                      }}
                      onPress={() => {
                        setSelectedItemReply(itemChild)
                        onReply(itemChild)
                      }}>
                      <Text style={styles.text_reply}>
                        {getStringMessage('lbl_reply')}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  {/* {itemChild.child_comments.length <= 0 && 
                    <View style={[styles.horizontal_divider, {
                      // marginTop: getHeightWidth(true, 30),
                      // marginHorizontal: getHeightWidth(false, 20),
                    }]} 
                  />} */}

                  {/* Sub Child Comment */}
                  {
                    itemChild.child_comments.length > 0 && 
                    itemChild.child_comments.map((itemSubChild, indexSubChild) => {
                      return(
                        <View key={indexSubChild}>
                          <View
                            style={{
                              position: 'absolute',
                              height: '100%',
                              width: 1,
                              backgroundColor: colors.gray_divider,
                              marginStart: widthPercentageToDP(15),
                            }}
                          />
                          <View style = {{marginLeft: getHeightWidth(false, 90), marginTop : indexSubChild != 0 ? getHeightWidth(true, 21) : 0}}>
                            <View style={[styles.row, {}]}>
                              <Image
                                style={styles.image_profile}
                                source={itemSubChild.customer?.photo_image_url ? {uri: itemSubChild.customer?.photo_image_url} : imagePath.ic_user}
                                resizeMode="contain"
                              />
                              <View style={styles.column}>
                                <Text style={styles.text_name}>{itemSubChild?.customer?.name}</Text>
                                <Text style={styles.text_online_duration}>{getConvertedDate(itemSubChild?.created_at)}</Text>
                              </View>
                              {
                                userID == itemSubChild?.customer?.id 
                                  ?
                                  <View style = {{flex : 1}}>
                                    <TouchableOpacity
                                      style={{
                                        alignItems: 'flex-end',
                                        justifyContent: 'flex-end',
                                        flex: 1,
                                      }}
                                      onPress={() => {
                                        if (selectedItemIndex === itemSubChild.id) {
                                          setSelectedItemIndex(null)
                                        } else {
                                          setCommentId(itemSubChild.id);
                                        // setSelectedItemIndex(index);
                                          handleMenuPress(itemSubChild.id);
                                        }
                                        
                                      }}
                                      // ref={ref => (menuRefs.current[index] = ref)}
                                      >
                                      <Image
                                        style={styles.image_menu}
                                        source={imagePath.ic_menu}
                                        resizeMode="contain"
                                      />
                                    </TouchableOpacity>

                                    {renderDeleteDialog(itemSubChild.id)}
                                  </View>
                                
                                  :
                                  null
                              }
                            </View>

                            <Text style={[styles.text_comment, {}]}>{itemSubChild?.comment}</Text>
                            {/* <TouchableOpacity
                              style={{
                                justifyContent: 'flex-end',
                                flex: 1,
                                alignItems: 'flex-end',
                              }}
                              onPress={() => onReply(itemSubChild)}>
                              <Text style={styles.text_reply}>
                                {getStringMessage('lbl_reply')}
                              </Text>
                            </TouchableOpacity> */}
                          </View>

                          {/* index == item.child_comments.length - 1 && indexChild == itemChild.child_comments.length - 1 && */}
                          {/* { 
                          index == item.child_comments.length - 1 && indexChild == itemChild.child_comments.length - 1 &&
                          <View style={[styles.horizontal_divider, {
                            marginTop: getHeightWidth(true, 30),
                            marginHorizontal: getHeightWidth(false, 60),
                          }]} />} */}
                        </View>
                      );
                    })
                  }

                </View>

              );
            })
          }

          { 
            <View style={styles.horizontal_divider} />
          }
      
      </View>
    );

  }

  const DialogDeleteComment = ({
    onPress,
    isVisible,
    onClose,
    // dialogPosition,
  }) => {
    // const {x, y} = dialogPosition;
    return (
      // <Modal transparent animationType="slide" visible={isVisible}>
      isVisible ? 
      <View
          style={[
            styles.delete_dialog_container,
            {position: 'absolute', right: 0, top: 25},
          ]}>
          <TouchableOpacity onPress={() => onPress()}>
            <Text
              style={[
                styles.text_name,
                {
                  // marginHorizontal: getHeightWidth(false, 0),
                  textAlign: 'center',
                  paddingVertical : getHeightWidth(true, 5)
                  // marginVertical: getHeightWidth(true, 5),
                  // marginHorizontal: getHeightWidth(false, 0),
                },
              ]}>
              {getStringMessage('lbl_delete_comment')}
            </Text>
          </TouchableOpacity>
        </View>
        :
        null
        
      // </Modal>
    );
  };

  return (
    <Modal 
      transparent={true}
      animationType={isVisible ? 'slide' : 'fade'}
      visible={isVisible}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{flex : 1}}
      >

        <Loader isVisible={isRefreshing} />

        <View
          style={[styles.dialog_container]}
          onPress={() => onClose()}>
            <TouchableOpacity style={{flex:0.2,width:'100%'}} onPress={() => onClose()}/>

            {/* <View style={styles.dialog_card} {...panResponder.panHandlers}> */}
          <View style={styles.dialog_card}>
            <View style={{alignItems: 'center', justifyContent: 'center'}}>
              <Image
                source={imagePath.img_dialog}
                style={styles.image_dialog_opener}
              />
            </View>

              {
                data.length > 0 ? 
                <FlatList
                  // nestedScrollEnabled={true}
                  style = {{flex : 1, marginBottom : getHeightWidth(true, 60)}}
                  data={data.reverse()}
                  renderItem={({item, index}) => renderCommentItem({item, index})}
                  keyExtractor={(item, index) => index.toString()}
                  inverted
                />
                :
                <View style = {{flex : 1, justifyContent : 'center', alignItems : 'center',}}>
                  <Text style = {{fontSize : fontSize.px_16, fontFamily : fonts.Semi_Bold, marginHorizontal : getHeightWidth(false, 15), textAlign : 'center'}}>
                    {getStringMessage('lblNoCommentsFound')}</Text>
                </View>
              }

              <View style={[styles.dialog_bottom_view, {
                borderTopStartRadius : selectedItemReply != null ? 10 : 0,
                borderTopEndRadius : selectedItemReply != null ? 10 : 0,
              }]}>
                {/* </View> */}

                { selectedItemReply != null ?
                  <View style = {[styles.replyViewStyle, {}]}>
                    <View style = {styles.replyTextViewStyle}>
                      <Text style = {styles.replyTitleTextStyle}>{selectedItemReply.customer?.name}</Text>
                      <Text style = {styles.replySubTextStyle}>{selectedItemReply.comment}</Text>
                    </View>

                    <View style = {{justifyContent : 'center'}}>
                      <TouchableOpacity 
                        onPress={() => {
                          setSelectedItemReply(null)
                          onReply(null)
                        }}
                        style = {styles.replyCloseImageViewStyle}>
                        <Image
                          source={imagePath.ic_close}
                          style = {styles.replyCloseImageStyle}
                          resizeMode='contain'
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                  :
                  null
                }

                <View style={[styles.row_dialog, {flex : 1}]}>
                  <TextInput
                    // defaultValue={'sdadas'}
                    style={{marginLeft: getHeightWidth(false, 20), flex : 1, paddingVertical : getHeightWidth(true, 10),}}
                    placeholder={getStringMessage('lblWhatAreYourThoughts')}
                    keyboardType="default"
                    value={value}
                    onChangeText={onChange}
                  />
                 {
                 !isLoading ?  
                 <TouchableOpacity onPress={() => onPress()}>
                    <View style={[styles.send_comment_btn_view, {}]}>
                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                          flex: 1,
                        }}>
                          
                        <Image
                          style={styles.image_up_arrow}
                          source={imagePath.ic_up_arrow}
                        />
                      </View>
                    </View>
                  </TouchableOpacity> 
                  : 
                   <View onPress={() => onPress()}>
                    <View style={styles.send_comment_btn_view}>
                     <View
                       style={{
                         alignItems: 'center',
                         justifyContent: 'center',
                         flex: 1,
                       }}>
                         
                       <ActivityIndicator size={'small'} color={'#25524a'}/>
                     </View>
                   </View>
                 </View>
                  }
                </View>
              </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default DialogComment;
