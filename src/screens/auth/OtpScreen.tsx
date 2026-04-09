import { useMemo, useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '../../store/AppStateContext';

export function OtpScreen() {
  const insets = useSafeAreaInsets();
  const { email, submitOtp } = useAppState();
  const [otp, setOtp] = useState('');
  const inputRef = useRef<TextInput>(null);

  const cleanOtp = otp.replace(/\D/g, '').slice(0, 6);
  const isValid = useMemo(() => cleanOtp.length === 6, [cleanOtp]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Pressable
        style={[styles.container, { paddingTop: insets.top + 16 }]}
        onPress={() => inputRef.current?.focus()}>
        <View />

        <View style={styles.content}>
          <View style={styles.heroBlock}>
            <Text style={styles.brand}>Insyde</Text>
            <Text style={styles.title}>Kodu daxil edin</Text>
            <Text style={styles.description}>
              <Text style={styles.email}>{email || '******@gmail.com'}</Text> unvanina
              gonderilen 6 reqemli kodu daxil edin
            </Text>
          </View>

          <View style={styles.codeRow}>
            {Array.from({ length: 6 }).map((_, index) => {
              const value = cleanOtp[index] ?? '';

              return (
                <Pressable
                  key={index}
                  onPress={() => inputRef.current?.focus()}
                  style={styles.codeBox}>
                  <Text style={styles.codeText}>{value}</Text>
                </Pressable>
              );
            })}
          </View>

          <TextInput
            ref={inputRef}
            value={cleanOtp}
            onChangeText={setOtp}
            keyboardType="number-pad"
            maxLength={6}
            autoFocus
            style={styles.hiddenInput}
          />

          <Pressable
            disabled={!isValid}
            onPress={() => submitOtp(cleanOtp)}
            style={[styles.primaryButton, !isValid && styles.primaryButtonDisabled]}>
            <Text style={styles.primaryButtonText}>Tesdiqle</Text>
          </Pressable>

          <View style={styles.footerLine}>
            <Text style={styles.footerText}>Kod almamisiniz?</Text>
            <Pressable>
              <Text style={styles.footerLink}>Yeniden gonder</Text>
            </Pressable>
          </View>
        </View>

        <View />
      </Pressable>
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
    paddingBottom: 28,
    backgroundColor: '#171719',
  },
  content: {
    marginTop: -20,
  },
  heroBlock: {
    alignItems: 'center',
    marginBottom: 26,
  },
  brand: {
    color: '#D4A82F',
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  title: {
    marginTop: 18,
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    marginTop: 10,
    maxWidth: 260,
    color: '#8E9098',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  email: {
    color: '#D4A82F',
    fontWeight: '700',
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 28,
  },
  codeBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#313238',
    backgroundColor: '#1E1F23',
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  primaryButton: {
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
  footerLine: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  footerText: {
    color: '#8E9098',
    fontSize: 12,
  },
  footerLink: {
    color: '#D4A82F',
    fontSize: 12,
    fontWeight: '700',
  },
});
