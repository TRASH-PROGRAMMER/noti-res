import react, { useState } from 'react';
import { Link } from 'expo-router';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

 export  default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

    const handleLogin = () => {
    // Handle login logic here
    console.log('Username:', username);
    console.log('Password:', password);
    };

    return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput   
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />
        <TextInput 
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
        <Link href="/inicio" asChild>
         <Button title="Login" onPress={handleLogin} />
        </Link>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },        
    title: {


    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    },
    input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
    },
});

