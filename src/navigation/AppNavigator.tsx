import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { BottomTabNavigator } from './BottomTabNavigator';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { AnimalDetail } from '../screens/AnimalDetail';
import { AddAnimal } from '../screens/AddAnimal';
import { ListingDetail } from '../screens/ListingDetail';
import { CreateListing } from '../screens/CreateListing';
import { TopicDetail } from '../screens/TopicDetail';
import { CreateTopic } from '../screens/CreateTopic';
import { ChatScreen } from '../screens/ChatScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator();

const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false }}>
    <AuthStack.Screen name="Login" component={LoginScreen} />
    <AuthStack.Screen name="Register" component={RegisterScreen} />
  </AuthStack.Navigator>
);

export const AppNavigator = () => {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator as any} />
        ) : (
          <>
            <Stack.Screen name="Main" component={BottomTabNavigator} />
            <Stack.Screen name="AnimalDetail" component={AnimalDetail} options={{ headerShown: true, title: 'Détail Animal' }} />
            <Stack.Screen name="AddAnimal" component={AddAnimal} options={{ headerShown: true, title: 'Ajouter un animal' }} />
            <Stack.Screen name="ListingDetail" component={ListingDetail} options={{ headerShown: true, title: 'Détail Annonce' }} />
            <Stack.Screen name="CreateListing" component={CreateListing} options={{ headerShown: true, title: 'Créer une annonce' }} />
            <Stack.Screen name="TopicDetail" component={TopicDetail} options={{ headerShown: true, title: 'Sujet' }} />
            <Stack.Screen name="CreateTopic" component={CreateTopic} options={{ headerShown: true, title: 'Nouveau Sujet' }} />
            <Stack.Screen name="Chat" component={ChatScreen} options={{ headerShown: true, title: 'Chat' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
