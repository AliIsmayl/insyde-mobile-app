import { StackScreenProps } from '@react-navigation/stack';
import { Pressable, StatusBar, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useAppState } from '../../store/AppStateContext';

type Props = StackScreenProps<RootStackParamList, 'Settings'>;

const LANGUAGE_OPTIONS = [
  { key: 'en', label: 'English', flag: 'EN' },
  { key: 'az', label: 'Azerbaycan', flag: 'AZ' },
] as const;

export function SettingsScreen({ navigation }: Props) {
  const { language, setLanguage, themeMode, setThemeMode } = useAppState();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#171719" />

      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>‹</Text>
          </Pressable>

          <Text style={styles.headerTitle}>Parametrlər</Text>

         
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconWrap}>
              <Text style={styles.sectionIcon}>⌘</Text>
            </View>
            <Text style={styles.sectionTitle}>Dil</Text>
          </View>

          <View style={styles.languageGrid}>
            {LANGUAGE_OPTIONS.map(option => {
              const active = option.key === language;
              const selectable = option.key === 'az' || option.key === 'en';

              return (
                <Pressable
                  key={option.key}
                  style={[
                    styles.languageButton,
                    active && styles.languageButtonActive,
                    !selectable && styles.languageButtonDisabled,
                  ]}
                  onPress={() => {
                    if (selectable) {
                      setLanguage(option.key);
                    }
                  }}>
                  <View
                    style={[
                      styles.languageFlagWrap,
                      active && styles.languageFlagWrapActive,
                    ]}>
                    <Text
                      style={[
                        styles.languageFlag,
                        active && styles.languageFlagActive,
                      ]}>
                      {option.flag}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.languageText,
                      active && styles.languageTextActive,
                      !selectable && styles.languageTextDisabled,
                    ]}>
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.themeRow}>
            <View style={styles.themeTextWrap}>
              <View style={styles.sectionHeader}>
                <View style={styles.iconWrap}>
                  <Text style={styles.sectionIcon}>☾</Text>
                </View>
                <Text style={styles.sectionTitle}>Görünüş</Text>
              </View>

              <Text style={styles.themeSubtext}>Qaranlıq rejim</Text>
            </View>

            <View style={styles.switchWrap}>
              <Switch
                value={themeMode === 'dark'}
                onValueChange={value => setThemeMode(value ? 'dark' : 'light')}
                thumbColor="#FFFFFF"
                trackColor={{ false: '#3D3E46', true: '#E1AA22' }}
                ios_backgroundColor="#3D3E46"
              />
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#171719',
  },
  container: {
    flex: 1,
    paddingHorizontal: 8,
    paddingTop: 8,
    backgroundColor: '#171719',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
    paddingHorizontal: 2,
  },
  backButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#24252A',
    borderWidth: 1,
    borderColor: '#313238',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    color: '#F3F4F6',
    fontSize: 20,
    lineHeight: 22,
    marginTop: -1,
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
  },
  avatarOuter: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarGlow: {
    position: 'absolute',
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E1AA22',
    opacity: 0.35,
  },
  avatarInner: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2B2C31',
    borderWidth: 1,
    borderColor: '#4E4020',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarHead: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F2E2AA',
    marginBottom: 2,
  },
  avatarBody: {
    width: 16,
    height: 10,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    backgroundColor: '#D1A63B',
  },
  sectionCard: {
    backgroundColor: '#1E1F23',
    borderWidth: 1,
    borderColor: '#2A2C31',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 12,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  sectionIcon: {
    color: '#E5E7EB',
    fontSize: 13,
  },
  sectionTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  languageButton: {
    width: '48.4%',
    minHeight: 38,
    borderRadius: 12,
    backgroundColor: '#2A2B31',
    borderWidth: 1,
    borderColor: '#32333A',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  languageButtonActive: {
    backgroundColor: '#E1AA22',
    borderColor: '#E1AA22',
  },
  languageButtonDisabled: {
    opacity: 0.9,
  },
  languageFlagWrap: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#3A3B42',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  languageFlagWrapActive: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  languageFlag: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
  },
  languageFlagActive: {
    color: '#1B1B1D',
  },
  languageText: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: '600',
  },
  languageTextActive: {
    color: '#1B1B1D',
    fontWeight: '700',
  },
  languageTextDisabled: {
    color: '#D7D9DF',
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  themeTextWrap: {
    flex: 1,
  },
  themeSubtext: {
    color: '#8D8F98',
    fontSize: 12,
    marginTop: 6,
    marginLeft: 28,
  },
  switchWrap: {
    marginLeft: 12,
    paddingLeft: 10,
  },
});

export default SettingsScreen;

