import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import InputScreen from './src/screens/InputScreen';
import SummaryScreen from './src/screens/SummaryScreen';
import AnalysisScreen from './src/screens/AnalysisScreen';

// Import theme
import { theme } from './src/theme/theme';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Input') {
                iconName = focused ? 'add-circle' : 'add-circle-outline';
              } else if (route.name === 'Summary') {
                iconName = focused ? 'list' : 'list-outline';
              } else if (route.name === 'Analysis') {
                iconName = focused ? 'analytics' : 'analytics-outline';
              }

              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#0078D7',
            tabBarInactiveTintColor: '#666',
            tabBarStyle: {
              backgroundColor: '#333',
              borderTopColor: '#444',
            },
            headerStyle: {
              backgroundColor: '#1a1a1a',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          })}
        >
          <Tab.Screen 
            name="Input" 
            component={InputScreen} 
            options={{ title: 'Add Budget' }}
          />
          <Tab.Screen 
            name="Summary" 
            component={SummaryScreen} 
            options={{ title: 'Budget Summary' }}
          />
          <Tab.Screen 
            name="Analysis" 
            component={AnalysisScreen} 
            options={{ title: 'Analysis' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
