import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { View, TouchableOpacity, Alert } from 'react-native';
import * as Location from 'expo-location';

// Import screens (we'll create these next)
import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import PlannerScreen from '../screens/PlannerScreen';
import MarketplaceScreen from '../screens/MarketplaceScreen';
import ProfileScreen from '../screens/ProfileScreen';

import { theme } from '../utils/theme';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// SOS Emergency Button Component
const SOSButton = () => {
  const handleSOS = async () => {
    try {
      // Get current location
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required for SOS feature');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      // Emergency contacts for Jharkhand
      const emergencyNumbers = [
        { name: 'Police', number: '100' },
        { name: 'Fire', number: '101' },
        { name: 'Medical', number: '108' },
        { name: 'Tourist Helpline', number: '1363' },
      ];

      Alert.alert(
        'SOS Emergency',
        `Your location: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}\\n\\nChoose emergency service:`,
        [
          { text: 'Police (100)', onPress: () => console.log('Calling Police') },
          { text: 'Medical (108)', onPress: () => console.log('Calling Medical') },
          { text: 'Tourist Help (1363)', onPress: () => console.log('Calling Tourist Help') },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Unable to get location for SOS');
    }
  };

  return (
    <TouchableOpacity
      onPress={handleSOS}
      style={{
        position: 'absolute',
        bottom: 90,
        right: 20,
        backgroundColor: theme.colors.error,
        borderRadius: 30,
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        zIndex: 1000,
      }}
    >
      <Ionicons name="warning" size={30} color="white" />
    </TouchableOpacity>
  );
};

// Main Tab Navigator
const TabNavigator = () => {
  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            switch (route.name) {
              case 'Home':
                iconName = focused ? 'home' : 'home-outline';
                break;
              case 'Map':
                iconName = focused ? 'map' : 'map-outline';
                break;
              case 'Planner':
                iconName = focused ? 'calendar' : 'calendar-outline';
                break;
              case 'Marketplace':
                iconName = focused ? 'storefront' : 'storefront-outline';
                break;
              case 'Profile':
                iconName = focused ? 'person' : 'person-outline';
                break;
              default:
                iconName = 'home-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textSecondary,
          tabBarStyle: {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          headerStyle: {
            backgroundColor: theme.colors.primary,
          },
          headerTintColor: 'white',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Jharkhand Tourism' }}
        />
        <Tab.Screen 
          name="Map" 
          component={MapScreen}
          options={{ title: 'Explore & AR' }}
        />
        <Tab.Screen 
          name="Planner" 
          component={PlannerScreen}
          options={{ title: 'Trip Planner' }}
        />
        <Tab.Screen 
          name="Marketplace" 
          component={MarketplaceScreen}
          options={{ title: 'Local Marketplace' }}
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{ title: 'Profile' }}
        />
      </Tab.Navigator>
      <SOSButton />
    </View>
  );
};

// Root Navigator
const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
