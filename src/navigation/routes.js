import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TreeListScreen from '../screens/TreeListScreen';
import TreeDetailScreen from '../screens/TreeDetailScreen';

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Trees"
          component={TreeListScreen}
        />

        <Stack.Screen
          name="Tree Details"
          component={TreeDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}