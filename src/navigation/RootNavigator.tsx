import { useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { SplashScreen } from '../screens/SplashScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { OtpScreen } from '../screens/auth/OtpScreen';
import HomeScreen from '../screens/home/HomeScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { useAppState } from '../store/AppStateContext';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Otp: undefined;
  Home: undefined;
  Settings: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { authStep, finishSplash } = useAppState();

  useEffect(() => {
    if (authStep !== 'splash') {
      return;
    }

    const timer = setTimeout(() => {
      finishSplash();
    }, 1800);

    return () => clearTimeout(timer);
  }, [authStep, finishSplash]);

  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}>
      {authStep === 'splash' ? (
        <Stack.Screen name="Splash" component={SplashScreen} />
      ) : null}

      {authStep === 'login' ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : null}

      {authStep === 'otp' ? (
        <Stack.Screen name="Otp" component={OtpScreen} />
      ) : null}

      {authStep === 'home' ? (
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              presentation: 'modal',
              headerShown: false,
            }}
          />
        </>
      ) : null}
    </Stack.Navigator>
  );
}
