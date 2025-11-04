
import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, Image, TouchableOpacity, StyleSheet, ActivityIndicator, Picker } from 'react-native';

const sampleHotels = [
  {
    id: '1',
    name: 'Grand Plaza',
    location: 'New York',
    rating: 4.5,
    pricePerNight: 150,
    imageUrl: 'https://example.com/hotel1.jpg',
  },
  {
    id: '2',
    name: 'Sea View Resort',
    location: 'Miami',
    rating: 4.2,
    pricePerNight: 180,
    imageUrl: 'https://example.com/hotel2.jpg',
  },
  {
    id: '3',
    name: 'Mountain Lodge',
    location: 'Denver',
    rating: 4.8,
    pricePerNight: 200,
    imageUrl: 'https://example.com/hotel3.jpg',
  },
];

export default function ExploreScreen({ navigation }) {
  const [hotels, setHotels] = useState([]);
  const [sortOption, setSortOption] = useState('price');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    setTimeout(() => {
      setHotels(sampleHotels);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let sortedHotels = [...hotels];
    if (sortOption === 'price') {
      sortedHotels.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortOption === 'rating') {
      sortedHotels.sort((a, b) => b.rating - a.rating);
    }
    setHotels(sortedHotels);
  }, [sortOption]);

  const renderHotel = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('HotelDetails', { hotel: item })}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.cardContent}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>{item.location}</Text>
        <Text style={styles.rating}>⭐ {item.rating} stars</Text>
        <Text style={styles.price}>${item.pricePerNight} / night</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#1E90FF" />
      </View>
    );
  }

  if (hotels.length === 0) {
    return (
      <View style={styles.empty}>
        <Text>No hotels available.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <View style={styles.filterContainer}>
        <Text>Sort by: </Text>
        <Picker
          selectedValue={sortOption}
          style={{ height: 50, width: 150 }}
          onValueChange={(itemValue) => setSortOption(itemValue)}
        >
          <Picker.Item label="Price" value="price" />
          <Picker.Item label="Rating" value="rating" />
        </Picker>
      </View>

      <FlatList
        data={hotels}
        keyExtractor={(item) => item.id}
        renderItem={renderHotel}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: 120,
    height: 100,
  },
  cardContent: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  location: {
    color: '#555',
  },
  rating: {
    marginTop: 5,
  },
  price: {
    marginTop: 5,
    fontWeight: 'bold',
    color: '#1E90FF',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
});
