import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  FlatList,
  View,
  TextInput,
  Image,
  Platform,
  Alert,

} from 'react-native';
import { colors, fontSize, fontWeight, fonts, } from '../utils/theme';
import imagePath from '../utils/imagePath';
import CommonString from '../utils/commonStrings';
// import NewStyle from '../styles/NewStyle';
import { get, isEmpty } from 'lodash';
import { getHeightWidth, printLog } from '../utils/utility';
import { heightPercentageToDP } from '../utils/ResponsiveScreen';

const CustomDropdown = ({
  label,
  dropdownData,
  selectedData,
  headerTitle,
  drawableImage,
  displayItemName,
  viewBGColor,
  errorText,
  errorFontColor,
  printParamName1,
  printParamName2,
  style
}) => {
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef();
  visibleRef.current = visible;
  const [data, setData] = useState([]);
  const [dropDownArray, setDropdownArray] = useState([]);
  const [displayLabel, setDisplayLabel] = useState('');
  const [viewWidth, setWidth] = useState(0)
  const [search, setSearch] = useState('');
  const searchRef = useRef()
  searchRef.current = search

  const [tempSearch, setTempSearch] = useState('')
  const tempSearchRef = useRef();
  tempSearchRef.current = tempSearch;
  const [tempDropDownData, setTempDropDownData] = useState([])
  const dropDownArrayRef = useRef();
  dropDownArrayRef.current = dropDownArray;

  const dataRef = useRef();
  dataRef.current = data;



  useEffect(() => {

    setDropdownArray(dropdownData)

    if (selectedData != null)
      setDisplayLabel(label);
    // CustomLogs(displayLabel, TYPE.INFO, "Dropdown ========> ", 0)
  }, [])

  const RenderDropdown = () => {

    printLog("Dropdown ========> ")

    if (visibleRef.current) {
      return (

        <View style={[styles.dropdown, {}]}>

          {dropDownArrayRef.current.length > 0 &&
          // dropDownArrayRef.current.map(({item, index}) => {
          //   return (renderFlatListForDropDown(item, index));
            
          // })
            <FlatList
              style={{flex : 1, height: getHeightWidth(true, 150), backgroundColor: colors.light_purple }}
              // showsVerticalScrollIndicator={false}
              data={dropDownArrayRef.current}
              contentContainerStyle={{ flexGrow: 1 }}
              // bounces={false}
              // scrollEnabled={true}
              // nestedScrollEnabled={true}
              renderItem={({ item, index }) =>
                renderFlatListForDropDown(item, index)
              }

            />
          }
        </View>

      );
    }
  };
  function renderFlatListForDropDown(item, index) {

    // CustomLogs("Dropdown ========> ")
    return (
      <TouchableOpacity key={index} style={{ flex: 1, paddingTop: getHeightWidth(true, 20),
        justifyContent: 'center',
        maxHeight: getHeightWidth(true, 50),}}

        onPress={() => returnSelectedItem(item, index)}
      >
        {/* <View
          style={{
            // backgroundColor: 'gray',
            // width: '100%',
            paddingTop: getHeightWidth(true, 20),
            justifyContent: 'center',
            maxHeight: getHeightWidth(true, 50),
            // paddingTop: paddings.VSpace_15PX
          }} */}
          {/* onPress={() => returnSelectedItem(item, index)}> */}
            {/* returnSelectedItem(item, index) */}
          <Text style={{ marginStart: getHeightWidth(false, 10), color: colors.color_black }}>{`${get(item,printParamName1,"")}${!isEmpty(get(item, printParamName1, '')) && !isEmpty(get(item, printParamName2, ''))?' - ':''}${get(item,printParamName2,"")}`}</Text>
          <View
            style={{
              // width: '100%',
              height: 1,
              backgroundColor: colors.border,
              marginTop: getHeightWidth(true, 10),
            }}
          />
        {/* </View> */}
      </TouchableOpacity>
    );
  }

  function returnSelectedItem(item, index) {
    // setDisplayLabel(`
    //   ${get(item,printParamName1,"")}
    //   ${!isEmpty(get(item,printParamName1,"")) && !isEmpty(get(item,printParamName1,""))?' - ':''}
    //   ${get(item,printParamName2,"")}`)

    setDisplayLabel(dropdownData[index].dial_code)
      // setDisplayLabel(`${get(item,printParamName1,"")}${!isEmpty(get(item,printParamName1,"")) && !isEmpty(get(item,printParamName1,""))?' - ':''}${get(item,printParamName2,"")}`)

    // `${item.name}, ${item.state.name}, ${item.country.name}`
    selectedData(dropDownArray[index])
    setVisible(false)
    // setTempSearch(dropDownArray[index][displayItemName])
  }

  // todo : 
  return (
    <View style = {{}}>
      <View style={style} >

        <TouchableOpacity
          style={{ flex: 1,}}
          onLayout={(event) => {
            const { x, y, width, height } = event.nativeEvent.layout;
            setWidth(width);
          }}
          onPress={() => setVisible(!visible)}
        >

          <Text style={[styles.dropDownTextSttyle, {
            color: colors.color_black,

          }]} >{displayLabel} </Text>

        </TouchableOpacity>

        <Image
          source={drawableImage != undefined ? drawableImage : imagePath.ic_down_arrow} resizeMode='contain'
          style={{
            width: getHeightWidth(true, 10),
            aspectRatio: 1,
            // marginStart: paddings.HSpace_12PX,
            alignSelf: 'center',
          }}
        />

      </View>
      {visibleRef.current && dropDownArrayRef.current.length > 0 && <RenderDropdown />}

      {
        isEmpty(errorText)
          ?
          null
          :
          <Text style={[NewStyle.inputErrorText, { color: isEmpty(errorFontColor) ? colors.colorTextRed : errorFontColor }]}>
            {errorText}
          </Text>
      }
    </View>
  );
};
export default CustomDropdown;

const styles = StyleSheet.create({

  dropDownContainerStyle: {
    // height: getHeightWidth(true, 50),
    // borderRadius: borderRadius.BR_5,
    // paddingVertical: getHeightWidth(true, 10),
    // width: '100%',
    // marginTop: paddings.VSpace_9PX,
    // // paddingVertical:heightPercentageToDP(1.5),
    // // paddingHorizontal: paddings.HSpace_12PX,
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent : 'space-between',
    // opacity: 0.7,
    // marginBottom: paddings.VSpace_13PX,
    // borderColor: colors.colorBackgroundBlack,

    flex : 1, 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: getHeightWidth(true, 5),
    paddingHorizontal: getHeightWidth(false, 5),
    borderRadius: getHeightWidth(true, 5),
    borderWidth: getHeightWidth(false, 1),
    borderColor: colors.border,
  },

  dropDownTextSttyle: {
    // marginStart: paddings.HSpace_10PX,
    fontSize: fontSize.px_18,
    paddingVertical: getHeightWidth(true, 10),
    // fontWeight: 'bold',
    // fontFamily : fontFamily.Regular,
  },

  // button: {
  //   // borderRadius: paddings.HSpace_4PX,
  //   borderWidth: 1,
  //   // borderColor: colors.colorBackgroundBlack,
  //   padding: 10,
  //   flex: 1,
  //   flexDirection: 'row',
  //   // justifyContent: 'space-between',
  //   // alignItems: 'center',

  // },
  // buttonText: {
  //   textAlign: 'center',
  // },
  dropdown: {
    position: 'absolute',
    // backgroundColor: 'gray',
    bottom: 40,
    justifyContent: 'center',
    width: 300,
    zIndex : 1
    // marginEnd: paddings.HSpace_17PX,
  },
  // labelTextStyle: {
  //   padding: paddings.HSpace_8PX,
  //   color: 'white',

  //   fontSize: fontSizes.pt_16,
  //   // fontFamily : fontFamily.Regular,
  // }
});






// import React, { useState, useEffect, useRef } from 'react';
// import {
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   FlatList,
//   View,
//   TextInput,
//   Image,
//   Platform,
//   ScrollView,

// } from 'react-native';

// import {
//   heightPercentageToDP,
//   widthPercentageToDP,
// } from '../utils/ResponsiveScreen';
// import { colors, fontSize, fontWeight, fonts, } from '../utils/theme';
// import imagePath from '../utils/imagePath';

// const CustomDropdown = ({
//   label,
//   dropdownData,
//   selectedData,
//   headerTitle,
//   drawableImage,
//   displayItemName,
//   viewBGColor,
//   paramName
// }) => {
//   const [visible, setVisible] = useState(false);
//   const visibleRef = useRef();
//   visibleRef.current = visible;
//   const [data, setData] = useState([]);
//   const [dropDownArray, setDropdownArray] = useState([]);
//   const [displayLabel, setDisplayLabel] = useState('');
//   const [viewWidth, setWidth] = useState(0)
//   const [search, setSearch] = useState('');
//   const searchRef = useRef()
//   searchRef.current = search

//   const [tempSearch, setTempSearch] = useState('')
//   const tempSearchRef = useRef();
//   tempSearchRef.current = tempSearch;
//   const [tempDropDownData, setTempDropDownData] = useState([])
//   const dropDownArrayRef = useRef();
//   dropDownArrayRef.current = dropDownArray;

//   const dataRef = useRef();
//   dataRef.current = data;



//   useEffect(() => {
//     setDisplayLabel(label);
//     setDropdownArray(dropdownData)
//     setVisible(true)

//     // if (selectedData != null)
//     //   setDisplayLabel(label);

//   }, [])





//   function renderDropdown () {
//     if (visibleRef.current) {
//       return (

//         <View style={[styles.dropdown,]}>


//           {dropDownArrayRef.current.length > 0 &&
          
//              <FlatList
//               style={{ maxHeight: heightPercentageToDP(19), backgroundColor: colors.light_purple,flex:1 }}
//               showsVerticalScrollIndicator={true}
//               data={dropdownData}
//               bounces={true}
//               scrollEnabled={true}
//               nestedScrollEnabled={true}
//               renderItem={({ item, index }) =>
//                 renderFlatListForDropDown(item, index)
//               }

//             />
        
//            }
//         </View>

//       );
//     }
//   };
//   function renderFlatListForDropDown(item, index) {

  
//     return (
//        <View style={{ height: heightPercentageToDP(6) }} key={index}> 
//         <TouchableOpacity
//           style={{
//             backgroundColor: colors.light_purple,
//             // width: '100%',
//             paddingTop: 10,
//             justifyContent: 'center',
//             maxHeight: heightPercentageToDP(6),
//           }}
//           onPress={() => returnSelectedItem(index)}>
//           <Text style={{ marginStart: widthPercentageToDP(4.36), color: colors.whiteColor }}>{`${item.dial_code} - ${item.name}`}</Text>
//           <View
//             style={{
//               // width: '100%',
//               height: 1,
//               backgroundColor: 'white',
//               marginTop: heightPercentageToDP('2'),
//             }}
//           />
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   function returnSelectedItem(index) {
//     selectedData(dropdownData[index].dial_code)
//     setVisible(false)
//     setTempSearch(dropdownData[index].dial_code)
//   }

//   // todo : 
//   return (
//     <View style={[styles.dropDownContainerStyle, {backgroundColor : viewBGColor}]} >
  
//       <TouchableOpacity
//         style={{ alignItems: 'center', justifyContent: 'center' }}
//         // onLayout={(event) => {
//         //   const { x, y, width, height } = event.nativeEvent.layout;
//         //   setWidth(width);
//         // }}
//         onPress={() => setVisible(!visible)}
//       >

//         <Text style={styles.dropDownTextSttyle} >{displayLabel} </Text>

//       </TouchableOpacity>

//       {visibleRef.current && dropDownArrayRef.current.length > 0 && renderDropdown()}

//     </View>
//   );
// };
// export default CustomDropdown;

// const styles = StyleSheet.create({

//   dropDownContainerStyle: {
   
//     paddingVertical: Platform.OS == 'ios' ? heightPercentageToDP(1.5) : heightPercentageToDP(1),
//     // width: '100%',
//     paddingHorizontal: widthPercentageToDP(1),
//     flexDirection: 'row',
//   },

//   dropDownTextSttyle: {
//     marginStart: widthPercentageToDP(8),
//     color: colors.whiteColor,
//     fontSize: fontSize.px_18,
//     fontFamily : fonts.Regular,
//   },

//   button: {
//     borderRadius: widthPercentageToDP(1),
//     borderWidth: 1,
//     borderColor: colors.blackColor,
//     padding: 10,
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',

//   },
//   buttonText: {
//     textAlign: 'center',
//   },
//   dropdown: {
//     position: 'absolute',
//     bottom: 50,
//     justifyContent: 'center',
//     // width: '100%',
//     // zIndex:1

//   },
//   labelTextStyle: {
//     padding: widthPercentageToDP(2),
//     color: 'white',

//     fontSize: fontSize.px_16,
//     fontFamily : fonts.Regular,
//   }
// });
