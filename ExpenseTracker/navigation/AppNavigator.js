import React, { useContext } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AuthContext } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import HomeScreen from '../screens/HomeScreen';
import ExpenseScreen from '../screens/ExpenseScreen';
import BudgetScreen from '../screens/BudgetScreen';

const AuthStack = createStackNavigator();
const MainTab = createBottomTabNavigator();

function MainTabNavigator() {
  return (
    <MainTab.Navigator>
      <MainTab.Screen name="Home" component={HomeScreen} />
      <MainTab.Screen name="Expenses" component={ExpenseScreen} />
      <MainTab.Screen name="Budgets" component={BudgetScreen} />
    </MainTab.Navigator>
  );
}

export default function AppNavigator() {
  const { userToken } = useContext(AuthContext);

  return (
    <AuthStack.Navigator>
      {userToken ? (
        <AuthStack.Screen 
          name="Main" 
          component={MainTabNavigator} 
          options={{ headerShown: false }}
        />
      ) : (
        <>
          <AuthStack.Screen 
            name="Login" 
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <AuthStack.Screen 
            name="SignUp" 
            component={SignUpScreen}
            options={{ headerShown: false }}
          />
        </>
      )}
    </AuthStack.Navigator>
  );
}
