import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Noti Res</Text>
      <Link href="/login" asChild>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.loginButton, pressed && styles.loginButtonPressed]}
        >
          <Text style={styles.loginButtonText}>Iniciar sesión</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '50%',
    padding: 24,
    backgroundColor: '#ec0f0f',
  },
  title: {
    marginBottom: 28,
    color: '#172B4D',
    fontSize: 30,
    fontWeight: 'bold',
  },
  loginButton: {
    minWidth: 220,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#1687D9',
    paddingHorizontal: 24,
  },
  loginButtonPressed: {
    opacity: 0.82,
  },
  loginButtonText: {
    backgroundColor: '#8d4b00',
    borderColor: '#8d4b00',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingHorizontal: 59,    
    paddingVertical: 16, 
    minWidth: 220,
    minHeight: 52,
    color: '#f5f5f5',
    fontSize: 16,
    fontWeight: '700',
  },
});
