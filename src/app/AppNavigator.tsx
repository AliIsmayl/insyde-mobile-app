import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { RootNavigator } from '../navigation/RootNavigator';
import { useAppState } from '../store/AppStateContext';

export function AppNavigator() {
  const { themeMode } = useAppState();
  const isDark = themeMode === 'dark';

  const navigationTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: isDark ? '#020617' : '#f8fafc',
      card: isDark ? '#0f172a' : '#ffffff',
      text: isDark ? '#f8fafc' : '#0f172a',
      primary: '#1ea36f',
      border: isDark ? '#1e293b' : '#e2e8f0',
    },
  };

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#020617' : '#f8fafc'}
      />
      <NavigationContainer theme={navigationTheme}>
        <RootNavigator />
      </NavigationContainer>
    </>
  );
}
