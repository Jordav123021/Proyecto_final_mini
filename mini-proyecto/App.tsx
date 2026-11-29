import './global.css';
import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { TasksProvider } from './src/context/TaskContext';
import { TasksScreen } from "./src/screens/Lista"
import { CalendarioScreen } from './src/screens/Calendario';
import { TemporizadorScreen } from './src/screens/Temporizador';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <TasksProvider>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
            backgroundColor: '#fae5c0',
            borderTopColor: '#f5be62',
            },
            tabBarActiveTintColor: '#faa20c',
            tabBarInactiveTintColor: '#000000',
            tabBarIcon: ({ color, size }) => {
              const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
                Tareas: 'checkbox-outline',
                Calendario: 'calendar-outline',
                Tenporizador: 'timer-outline',
              };
              return <Ionicons name={icons[route.name]} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Tareas" component={TasksScreen} />
          <Tab.Screen name="Calendario" component={CalendarioScreen} />
          <Tab.Screen name="Tenporizador" component={TemporizadorScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </TasksProvider>
  );
}