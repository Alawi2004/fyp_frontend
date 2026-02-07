import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import DriverHomeScreen from '../screens/driver/DriverHomeScreen';
import TripControlScreen from '../screens/driver/TripControlScreen';
import LiveTrackingScreen from '../screens/driver/LiveTrackingScreen';
import { COLORS } from '../utils/constants';

const Tab = createBottomTabNavigator();

export default function DriverNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Trip') {
            iconName = focused ? 'car' : 'car-outline';
          } else if (route.name === 'Tracking') {
            iconName = focused ? 'navigate' : 'navigate-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray,
        headerShown: true,
      })}
    >
      <Tab.Screen name="Home" component={DriverHomeScreen} />
      <Tab.Screen name="Trip" component={TripControlScreen} />
      <Tab.Screen name="Tracking" component={LiveTrackingScreen} />
    </Tab.Navigator>
  );
}