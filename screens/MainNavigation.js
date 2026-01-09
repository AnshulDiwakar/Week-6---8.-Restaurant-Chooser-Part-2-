import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import PeopleScreen from "./PeopleScreen";
import RestaurantsScreen from "./RestaurantsScreen";
import DecisionScreen from "./DecisionScreen";

const Tab = createMaterialTopTabNavigator();

export default function MainNavigation() {
  return (
    <NavigationContainer>
      <Tab.Navigator initialRouteName="Decision">
        <Tab.Screen name="People" component={PeopleScreen} />
        <Tab.Screen name="Decision" component={DecisionScreen} />
        <Tab.Screen name="Restaurants" component={RestaurantsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
