import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, TextInput, Button, FlatList, Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@product_list_data';

export default function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  // 1. Load data on startup
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue != null) setProducts(JSON.parse(jsonValue));
    } catch (e) {
      console.error("Failed to load", e);
    }
  };

  // 2. Save data
  const saveData = async (newList) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    } catch (e) {
      Alert.alert("Error", "Could not save data");
    }
  };

  const addProduct = () => {
    if (!name || !price) return;
    const newList = [...products, { id: Date.now().toString(), name, price }];
    setProducts(newList);
    saveData(newList);
    setName('');
    setPrice('');
  };

  const renderItem = ({ item }) => (
    <View style={styles.pad}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>${item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Product" value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" />
        <Button title="Add" onPress={addProduct} />
      </View>

      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={3} // Sets the 3-column layout
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 10 },
  inputContainer: { flexDirection: 'row', marginBottom: 20, gap: 5 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 5 },
  list: { justifyContent: 'space-between' },
  pad: {
    flex: 1,
    margin: 5,
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    alignItems: 'center',
    maxWidth: '30%' // Ensures they fit in 3 columns
  },
  name: { fontWeight: 'bold' },
  price: { color: 'green' }
});
