import * as React from 'react';
import { TouchableOpacity } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AboutScreen from '../screens/AboutScreen';

const Stack = createStackNavigator();

const menuButton = (navigation) => () => (
  <TouchableOpacity
    onPress={() => navigation.openDrawer()}
    style={{ marginLeft: 16 }}
  >
    <Ionicons name="menu" size={24} color="black" />
  </TouchableOpacity>
);

function HomeStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'Home',
          headerLeft: menuButton(navigation),
        })}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Stack.Navigator>
  );
}

function AboutStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="AboutScreen"
        component={AboutScreen}
        options={({ navigation }) => ({
          title: 'About',
          headerLeft: menuButton(navigation),
        })}
      />
    </Stack.Navigator>
  );
}

export { HomeStackNavigator, AboutStackNavigator };
