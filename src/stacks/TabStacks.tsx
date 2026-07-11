import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/Main/HomeScreen';
import DetailScreen from '../screens/Main/DetailScreen';

const Tab = createBottomTabNavigator();

const TabStacks = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: true }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Ana səhifə',
          tabBarActiveTintColor: '#6a51ae',
          tabBarInactiveTintColor: 'gray',
        }}
      />
      <Tab.Screen
        name="Detail"
        component={DetailScreen}
        options={{
          title: 'Detallar',
          tabBarActiveTintColor: '#e07a5f',
          tabBarInactiveTintColor: 'gray',
        }}
      />
    </Tab.Navigator>
  );
};

export default TabStacks;