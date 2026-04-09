import { Pressable, Text, View } from 'react-native';
import { useAppState } from '../../store/AppStateContext';
import { useTranslation } from '../../hooks/useTranslation';

export function SettingsScreen() {
  const t = useTranslation();
  const { language, setLanguage, themeMode, setThemeMode, authStep } = useAppState();

  if (authStep !== 'home') {
    return null;
  }

  return (
    <View className="absolute bottom-4 right-4 w-[320px] rounded-[28px] bg-white p-5 shadow-card dark:bg-slate-900">
      <Text className="text-lg font-semibold text-slate-950 dark:text-white">
        {t.settings}
      </Text>

      <Text className="mt-5 text-sm font-semibold text-slate-500 dark:text-slate-400">
        {t.language}
      </Text>
      <View className="mt-3 flex-row gap-3">
        <OptionChip
          label={t.azerbaijani}
          active={language === 'az'}
          onPress={() => setLanguage('az')}
        />
        <OptionChip
          label={t.english}
          active={language === 'en'}
          onPress={() => setLanguage('en')}
        />
      </View>

      <Text className="mt-5 text-sm font-semibold text-slate-500 dark:text-slate-400">
        {t.theme}
      </Text>
      <View className="mt-3 flex-row gap-3">
        <OptionChip
          label={t.light}
          active={themeMode === 'light'}
          onPress={() => setThemeMode('light')}
        />
        <OptionChip
          label={t.dark}
          active={themeMode === 'dark'}
          onPress={() => setThemeMode('dark')}
        />
      </View>
    </View>
  );
}

function OptionChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-full px-4 py-3 ${
        active ? 'bg-brand-500' : 'bg-slate-100 dark:bg-slate-800'
      }`}>
      <Text
        className={`text-sm font-medium ${
          active ? 'text-white' : 'text-slate-600 dark:text-slate-300'
        }`}>
        {label}
      </Text>
    </Pressable>
  );
}
