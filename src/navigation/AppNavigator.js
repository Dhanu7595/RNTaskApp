import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import MonthlyAttendance from "../screens/MonthlyAttendance";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (
    <NavigationContainer>

      <Stack.Navigator initialRouteName="SplashScreen">

        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{ headerShown:false }}
        />

        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{ title:"LoginScreen",headerShown:false }}
      
        />

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title:"HomeScreen" ,headerShown:false}}
           
        />

        <Stack.Screen
          name="MonthlyAttendance"
          component={MonthlyAttendance}
          options={{ title:"MonthlyAttendance",headerShown:false }}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}