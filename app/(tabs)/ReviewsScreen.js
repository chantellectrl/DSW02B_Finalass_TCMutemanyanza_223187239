import { useContext, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../context/AuthProvider';

const initialReviews = [
  { id: '1', rating: 4, text: 'Great hotel, enjoyed my stay!' },
  { id: '2', rating: 5, text: 'Excellent location and service.' },
];

export default function ReviewsScreen({ hotelId }) {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(0);

  const handleAddReview = () => {
    if (newReviewRating === 0 || newReviewText.trim() === '') {
      Alert.alert('Please select rating and write a review');
      return;
    }
    const newReview = {
      id: Math.random().toString(),
      rating: newReviewRating,
      text: newReviewText,
    };
    setReviews([newReview, ...reviews]);
    setShowForm(false);
    setNewReviewText('');
    setNewReviewRating(0);
  };

  const renderStars = (rating, size = 20) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Icon
          key={i}
          name={i <= rating ? 'star' : 'star-border'}
          size={size}
          color="#FFD700"
        />
      );
    }
    return <View style={{ flexDirection: 'row' }}>{stars}</View>;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Reviews</Text>
      
      {reviews.length === 0 ? (
        <Text style={{ fontStyle: 'italic' }}>No reviews yet.</Text>
      ) : (
        <FlatList
          data={reviews}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.reviewItem}>
              {renderStars(item.rating)}
              <Text style={styles.reviewText}>{item.text}</Text>
            </View>
          )}
        />
      )}

      {user && !showForm && (
        <Button title="Add Review" onPress={() => setShowForm(true)} />
      )}

      {showForm && (
        <View style={styles.formContainer}>
          <Text style={{ marginBottom: 10 }}>Your Rating:</Text>
          <View style={{ flexDirection: 'row', marginBottom: 10 }}>
            {[1,2,3,4,5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setNewReviewRating(star)}>
                <Icon
                  name={star <= newReviewRating ? 'star' : 'star-border'}
                  size={30}
                  color="#FFD700"
                />
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            style={styles.input}
            placeholder="Write your review"
            multiline
            value={newReviewText}
            onChangeText={setNewReviewText}
          />
          <Button title="Submit" onPress={handleAddReview} />
          <Button title="Cancel" onPress={() => setShowForm(false)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  reviewItem: { marginBottom: 10, padding: 10, backgroundColor: '#f0f0f0', borderRadius: 8 },
  reviewText: { marginTop: 5 },
  input: { height: 80, borderColor: '#ccc', borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 },
  formContainer: { marginTop: 20 },
});

