import { StatusBar, View } from 'react-native';
import { SplashScreen } from '../screens/SplashScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { OtpScreen } from '../screens/auth/OtpScreen';
import { HomeScreen } from '../screens/home/HomeScreen.web';
import { SettingsScreen } from '../screens/settings/SettingsScreen.web';
import { useAppState } from '../store/AppStateContext';

export function AppNavigator() {
  const { authStep, themeMode } = useAppState();
  const isDark = themeMode === 'dark';

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-950">
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#020617' : '#f8fafc'}
      />

      {authStep === 'splash' ? <SplashScreen /> : null}
      {authStep === 'login' ? <LoginScreen /> : null}
      {authStep === 'otp' ? <OtpScreen /> : null}
      {authStep === 'home' ? (
        <>
          <HomeScreen />
          <SettingsScreen />
        </>
      ) : null}
    </View>
  );
}
