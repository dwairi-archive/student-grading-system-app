import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import CourseScreen from '../screens/CourseScreen';
import { useSelector } from 'react-redux';
import LogoutButton from '../components/shared/LogoutButton';

const Stack = createNativeStackNavigator();

const AppStackNavigator = () => {

    const isLoggedIn = useSelector(state => state.auth.isLoggedIn);

    return (
        <Stack.Navigator>
            {
                isLoggedIn ?
                    <>
                        <Stack.Screen name='HomeScreen' component={HomeScreen} options={{
                            headerRight: () => <LogoutButton />
                        }} />
                        <Stack.Screen name='CourseScreen' component={CourseScreen} />
                    </>
                    :
                    <Stack.Screen name='LoginScreen' component={LoginScreen} options={{ headerShown: false }} />

            }

        </Stack.Navigator>
    );
}

export default AppStackNavigator;