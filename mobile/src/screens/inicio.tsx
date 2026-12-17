import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const getData = async (): Promise<any[]> => [];//Reemplaza con tu lógica real de obtención de datos

// Pantalla de inicio que muestra una lista de elementos obtenidos de una API.
const InicioScreen = () => {
  const [data, setData] = useState<any[]>([]);// Estado para almacenar los datos obtenidos de la API
// useEffect para obtener los datos cuando el componente se monta
    useEffect(() => {
    const fetchData = async () => {// Función para obtener los datos de la API
      try {
        const result = await getData(); // Fetch data from your API
        setData(result);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    fetchData();
    }, []);// Un array de dependencias vacío significa que este efecto se ejecuta una vez al montarse

// Función para renderizar cada elemento de la lista
  const renderItem = ({ item }: { item: any }) =>
    React.createElement(
      TouchableOpacity,
      {
        style: styles.itemContainer,
        onPress: () => navigation.navigate('DetailScreen' as never, { itemId: item.id } as never),
      },
      React.createElement(Text, { style: styles.itemText }, item.name),
    );

  return React.createElement(
    View,
    { style: styles.container },
    React.createElement(Text, { style: styles.title }, 'Alertas en tiempo real'),
    React.createElement(FlatList, {
      data,
      renderItem,
      keyExtractor: (item: any) => item.id.toString(),
    }),
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16,paddingHorizontal: 20,
    paddingTop: 100, },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 16, textAlign: 'left', },
  itemContainer: {
    padding: 16,
    paddingHorizontal: 59,
    paddingVertical: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
    alignItems: 'flex-start',
  },
  itemText: { fontSize: 160, 
     textAlign: 'left'

  },

});

export default InicioScreen;