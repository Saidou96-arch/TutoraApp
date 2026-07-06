import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

import Footer from '../components/Footer';
import HomeScreen from '../screens/HomeScreen';
import ChatScreen from '../screens/ChatScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import CallsScreen from '../screens/CallScreen';
import SettingsScreen from '../screens/SettingScreen';

import OurTeacherScreen from '../screens/OurTeacherScreen';
import SearchScreen from '../screens/SearchScreen';
import TeacherProfileScreen from '../screens/TutorProfileScreen';
import RequestDemoScreen from '../screens/DemoScreen';
import DemoConfirmationScreen from '../screens/DemoConfirmationScreen';
import MyCoursesScreen from '../screens/CourseScreen';
import ClassroomScreen from '../screens/ClasseScreen';
import LibraryScreen from '../screens/LibraryScreen';
import VideoScreen from '../screens/VideoScreen';


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        initialRouteName="Accueil"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarPosition: 'top',
          tabBarActiveTintColor: '#2196F3',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
              height: 70 + insets.top,
              paddingTop: insets.top,
          },
          tabBarLabelStyle: {
              fontSize: 12,
          },

          tabBarIcon: ({ color, size }) => {
            let iconName;

            switch (route.name) {
              case 'Accueil':
                iconName = 'home';
                break;
              case 'Chat':
                iconName = 'message-square';
                break;
              case 'Profile':
                iconName = 'user';
                break;
              case 'Calls':
                iconName = 'video';
                break;
              case 'Settings':
                iconName = 'settings';
                break;
              default:
            }

            return <Feather name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Accueil" component={HomeScreen} />
        <Tab.Screen name="Chat" component={ChatScreen} />
        <Tab.Screen name="Profile" component={UserProfileScreen} />
        <Tab.Screen name="Calls" component={CallsScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
      <Footer />
    </View>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AppFlow" component={MainTabs} />
      <Stack.Screen name="TutorProfile" component={TeacherProfileScreen} />
      <Stack.Screen name="tutors" component={OurTeacherScreen} />
      <Stack.Screen name="search" component={SearchScreen} />
      <Stack.Screen name="RequestDemo" component={RequestDemoScreen} />
      <Stack.Screen name="DemoConfirmation" component={DemoConfirmationScreen} />

      <Stack.Screen name="courses" component={MyCoursesScreen} />
      <Stack.Screen name="classroom" component={ClassroomScreen} />
      <Stack.Screen name="library" component={LibraryScreen} />
      <Stack.Screen name="videos" component={VideoScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
