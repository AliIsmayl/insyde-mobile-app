import { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '../../store/AppStateContext';
import { useTranslation } from '../../hooks/useTranslation';

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const t = useTranslation();
  const { submitEmail } = useAppState();
  const [email, setEmail] = useState('');

  const isValid = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
        <View />

        <View style={styles.content}>
          <View style={styles.heroBlock}>
            <Text style={styles.brand}>Insyde</Text>
            <Text style={styles.subtitle}>{t.loginBrandSubtitle}</Text>
            <Text style={styles.description}>{t.loginBrandBody}</Text>
          </View>

          <View style={styles.formBlock}>
            <Text style={styles.label}>{t.emailLabel}</Text>

            <View style={styles.inputShell}>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder={t.emailPlaceholder}
                placeholderTextColor="#6F7078"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <Pressable
              disabled={!isValid}
              onPress={() => submitEmail(email)}
              style={[
                styles.primaryButton,
                !isValid && styles.primaryButtonDisabled,
              ]}>
              <Text style={styles.primaryButtonText}>{t.continue} {'>'}</Text>
            </Pressable>

            <Pressable style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>{t.signUpPrompt}</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {t.legalPrefix}{' '}
            <Text style={styles.footerHighlight}>{t.legalTerms}</Text> {t.legalAnd}{' '}
            <Text style={styles.footerHighlight}>{t.legalPrivacy}</Text>{' '}
            {t.legalSuffix}
          </Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#171719',
  },
  content: {
    paddingBottom: 32,
  },
  heroBlock: {
    marginBottom: 44,
  },
  brand: {
    color: '#D4A82F',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  subtitle: {
    marginTop: 14,
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  description: {
    marginTop: 8,
    maxWidth: 260,
    color: '#8E9098',
    fontSize: 14,
    lineHeight: 22,
  },
  formBlock: {
    gap: 12,
  },
  label: {
    marginBottom: 4,
    color: '#F4F4F5',
    fontSize: 14,
    fontWeight: '600',
  },
  inputShell: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#313238',
    backgroundColor: '#232326',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  input: {
    color: '#FFFFFF',
    fontSize: 15,
    paddingVertical: 0,
  },
  primaryButton: {
    marginTop: 12,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#D4A82F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonDisabled: {
    backgroundColor: '#7A6521',
  },
  primaryButtonText: {
    color: '#171719',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    marginTop: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#F3F4F6',
    fontSize: 13,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 6,
  },
  footerText: {
    textAlign: 'center',
    color: '#6E6F75',
    fontSize: 11,
    lineHeight: 18,
  },
  footerHighlight: {
    color: '#D4A82F',
  },
});
