import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';


export default function HomeScreen() {
  return (
    <View style={styles.container}>
     <Image
        source={require('../../assets/imagenes/fondo.webp')}
        style={styles.background}
        resizeMode="cover"
        accessible={false}
      />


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
  
  background: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '50%',
    padding: 24,
    backgroundColor: '#ededed',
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
