import { Stack } from 'expo-router';
import React from 'react';
// Este es el punto de entrada principal de la aplicación. Configura la pila de navegación.
export default function App() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
