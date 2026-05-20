import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./page/LoginScreen";
import DashboardScreen from "./page/DashboardScreen";
import SapiScreen from "./page/SapiScreen";
import DombaScreen from "./page/DombaScreen";
import KambingScreen from "./page/KambingScreen";
import DetailScreen from "./page/DetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Sapi" component={SapiScreen} />
        <Stack.Screen name="Domba" component={DombaScreen} />
        <Stack.Screen name="Kambing" component={KambingScreen} />
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
