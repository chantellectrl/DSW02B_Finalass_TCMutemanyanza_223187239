
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const slides = [
  {
    key: '1',
    title: 'Browse Hotels',
    text: 'Discover amazing hotels around you with detailed information.',
    image: require('../assets/onboarding1.png'),
  },
  {
    key: '2',
    title: 'Book Rooms',
    text: 'Easily book rooms with a simple and fast booking flow.',
    image: require('../assets/onboarding2.png'),
  },
  {
    key: '3',
    title: 'Leave Reviews',
    text: 'Share your experience and read honest reviews from others.',
    image: require('../assets/onboarding3.png'),
  },
];

export default function OnboardingScreens({ navigation, onDone }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onDone(); 
    }
  };

  const { title, text, image } = slides[currentIndex];

  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>
          {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  image: { width: width * 0.8, height: width * 0.8 },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 20, textAlign: 'center' },
  text: { fontSize: 16, marginTop: 10, textAlign: 'center', color: '#666' },
  button: {
    marginTop: 30,
    backgroundColor: '#1e90ff',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
