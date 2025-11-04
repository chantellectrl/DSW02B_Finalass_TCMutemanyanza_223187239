
import { useContext, useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../context/AuthProvider';

const sampleReviews = [
  { id: '1', rating: 5, text: 'Excellent stay! Highly recommend.', userId: 'user1' },
  { id: '2', rating: 4, text: 'Very comfortable and clean.', userId: 'user2' },
];

export default function ReviewsSection() {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState(sampleReviews);
  const [modalVisible, setModalVisible] = useState(false);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(0);
  const [hasReviewed, setHasReviewed] = useState(false);

  const openModal = () => {
    if (!user) {
      Alert.alert('Sign in required', 'Please sign in to add a review.');
      return;
    }
    if (hasReviewed) {
      Alert.alert('Review exists', 'You have already submitted a review.');
      return;
    }
    setModalVisible(true);
  };

  const submitReview = () => {
    if (newReviewRating === 0) {
      Alert.alert('Rating required', 'Please select a star rating.');
      return;
    }
    if (newReviewText.trim() === '') {
      Alert.alert('Review text required', 'Please enter your review.');
      return;
    }

    const newReview = {
      id: Math.random().toString(),
      rating: newReviewRating,
      text: newReviewText.trim(),
      userId: user.uid,
    };

    setReviews([newReview, ...reviews]);
    setHasReviewed(true);
    setModalVisible(false);
    setNewReviewText('');
    setNewReviewRating(0);
    Alert.alert('Thank you!', 'Thanks for your review.');
  };

  const renderStars = (count) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Icon
          key={i}
          name={i <= count ? 'star' : 'star-border'}
          size={20}
          color="#FFD700"
        />
      );
    }
    return <View style={{ flexDirection: 'row' }}>{stars}</View>;
  };

  const renderReview = ({ item }) => (
    <View style={styles.reviewCard}>
      {renderStars(item.rating)}
      <Text style={styles.reviewText}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Reviews</Text>

      {reviews.length === 0 ? (
        <Text style={styles.noReviews}>No reviews yet. Be the first to review!</Text>
      ) : (
        <FlatList
          data={reviews}
          keyExtractor={(item) => item.id}
          renderItem={renderReview}
          style={{ maxHeight: 200 }}
        />
      )}

      {!hasReviewed && (
        <Button title="Add Review" onPress={openModal} />
      )}

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add Review</Text>

            <View style={styles.starSelector}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity
                  key={star}
                  onPress={() => setNewReviewRating(star)}
                >
                  <Icon
                    name={star <= newReviewRating ? 'star' : 'star-border'}
                    size={40}
                    color="#FFD700"
                  />
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.textInput}
              placeholder="Write your review here"
              multiline
              numberOfLines={4}
              value={newReviewText}
              onChangeText={setNewReviewText}
            />

            <View style={styles.modalButtons}>
              <Button title="Cancel" onPress={() => setModalVisible(false)} />
              <Button title="Submit" onPress={submitReview} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20, paddingHorizontal: 10 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  noReviews: { fontStyle: 'italic', color: '#888', marginBottom: 10 },
  reviewCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  reviewText: { marginTop: 5, fontSize: 16 },
  modalBackground: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  starSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    textAlignVertical: 'top',
  },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },
});
