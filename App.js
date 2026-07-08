import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Tambahkan ekstensi .js secara tegas
import SummaryScreen from './src/screens/SummaryScreen.js';
import MeetingsScreen from './src/screens/MeetingsScreen.js';
import ScheduleScreen from './src/screens/ScheduleScreen.js';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#2563eb' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          tabBarActiveTintColor: '#2563eb',
        }}
      >
        <Tab.Screen 
          name="Ringkasan" 
          component={SummaryScreen} 
          options={{ title: 'Ringkasan MK' }}
        />
        <Tab.Screen 
          name="Pertemuan" 
          component={MeetingsScreen} 
          options={{ title: 'Daftar Pertemuan' }}
        />
        <Tab.Screen 
          name="Jadwal" 
          component={ScheduleScreen} 
          options={{ title: 'Jadwal Harian' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}