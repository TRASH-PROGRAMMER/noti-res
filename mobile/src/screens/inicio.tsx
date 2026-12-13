import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { getData } from '../services/api'; // Assuming you have an API service to fetch data

const InicioScreen = () => {
  const [data, setData] = useState<any[]>([]);

    useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getData(); // Fetch data from your API
        setData(result);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
    fetchData();
    }, []);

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
    React.createElement(Text, { style: styles.title }, 'Inicio Screen'),
    React.createElement(FlatList, {
      data,
      renderItem,
      keyExtractor: (item: any) => item.id.toString(),
    }),
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  itemContainer: {
    padding: 16,
    paddingHorizontal: 59,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  itemText: { fontSize: 16 },
});

export default InicioScreen;