import 'react-native-gesture-handler';
import React from 'react';
import { TouchableOpacity, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '@/screens/HomeScreen';
import DetailScreen from '@/screens/DetailScreen';
import ReviewScreen from '@/screens/ReviewScreen';
import ExploreScreen from '@/screens/ExploreScreen';
import ProfileScreen from '@/screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0F4C81' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen
        name="HomeList"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'Kuliner Aceh',
          headerRight: () => (
            <TouchableOpacity
              style={{ marginRight: 14 }}
              onPress={() =>
                Alert.alert(
                  'Info Katalog',
                  'Menampilkan 6 kuliner khas Aceh dengan fitur navigasi Stack, Tab, dan Review.'
                )
              }
            >
              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }: any) => ({
          title: route.params?.judul || 'Detail Kuliner',
        })}
      />
      <Stack.Screen
        name="Review"
        component={ReviewScreen}
        options={({ route }: any) => ({
          title: route.params?.judul ? `Review • ${route.params.judul}` : 'Review',
        })}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: '#0F4C81' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
          tabBarActiveTintColor: '#EA580C',
          tabBarInactiveTintColor: '#64748B',
          tabBarStyle: { height: 62, paddingBottom: 8, paddingTop: 6 },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: React.ComponentProps<typeof Ionicons>['name'] =
              'restaurant-outline';

            if (route.name === 'Home') {
              iconName = focused ? 'restaurant' : 'restaurant-outline';
            } else if (route.name === 'Explore') {
              iconName = focused ? 'compass' : 'compass-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person-circle' : 'person-circle-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{ title: 'Kuliner', headerShown: false }}
        />
        <Tab.Screen
          name="Explore"
          component={ExploreScreen}
          options={{ title: 'Explore' }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: 'Profile' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}