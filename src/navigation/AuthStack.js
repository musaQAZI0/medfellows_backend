import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignInScreen from "../ui/authentication/SignInScreen";
import SignUpScreen from "../ui/authentication/SignUpScreen";
import { STACK } from "../utils/constants";
import { getStringMessage } from "../utils/utility";
const Stack = createNativeStackNavigator();

const AuthStack = () =>{
  return(
      // <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown : false}}>
          <Stack.Screen
            name={STACK.LOGIN_SCREEN}
            component={SignInScreen}
            options={{title: getStringMessage('lbl_signin')}}
          />
        <Stack.Screen name={STACK.REGISTER_SCREEN} component={SignUpScreen} options={{title: getStringMessage('lblSignUp')}}/>
        </Stack.Navigator>
      // </NavigationContainer>
  )
};

export default AuthStack;