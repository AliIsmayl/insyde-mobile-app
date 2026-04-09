import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function SplashScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#171719" />

      <View style={styles.container}>
        <Text style={styles.brand}>Insyde</Text>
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
    backgroundColor: '#171719',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  brand: {
    color: '#D4A82F',
    fontSize: 58,
    fontWeight: '800',
    letterSpacing: -1.6,
  },
});

