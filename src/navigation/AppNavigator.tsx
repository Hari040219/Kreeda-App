import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import DashboardScreen from '../screens/DashboardScreen';
import StudentListScreen from '../screens/StudentListScreen';
import AddStudentScreen from '../screens/AddStudentScreen';
import StudentProfileScreen from '../screens/StudentProfileScreen';
import PerformanceScreen from '../screens/PerformanceScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <Stack.Navigator>
      {user == null ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Main" component={DashboardScreen} options={{ title: 'Dashboard' }} />
          <Stack.Screen name="Students" component={StudentListScreen} options={{ title: 'Students' }} />
          <Stack.Screen name="AddStudent" component={AddStudentScreen} options={{ title: 'Add Athlete' }} />
          <Stack.Screen name="StudentProfile" component={StudentProfileScreen} options={{ title: 'Athlete Profile' }} />
          <Stack.Screen name="Performance" component={PerformanceScreen} options={{ title: 'Performance Analytics' }} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
