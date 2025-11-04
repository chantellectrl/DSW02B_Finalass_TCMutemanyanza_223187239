
import { signOut, updateProfile } from 'firebase/auth';
import { useContext, useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { AuthContext } from '../../context/AuthProvider';
import { auth } from '../../firebaseConfig';

export default function ProfileScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || '');
  const [editing, setEditing] = useState(false);
  const [userBookings, setUserBookings] = useState([
    { id: '1', hotelName: 'Grand Plaza', checkIn: '2025-12-01', checkOut: '2025-12-07' },
    { id: '2', hotelName: 'Sea View Resort', checkIn: '2025-10-15', checkOut: '2025-10-20' },
  ]);

  useEffect(() => {
    
  }, []);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert('Name cannot be empty');
      return;
    }
    try {
      await updateProfile(auth.currentUser, { displayName: name });
      Alert.alert('Profile updated');
      setEditing(false);
    } catch (error) {
      Alert.alert('Error updating profile', error.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace('SignIn');
  };

  const renderBooking = ({ item }) => (
    <View style={styles.bookingCard}>
      <Text style={styles.bookingHotelName}>{item.hotelName}</Text>
      <Text>{`From ${item.checkIn} to ${item.checkOut}`}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profile</Text>

      <Text>Email: {user.email}</Text>

      {editing ? (
        <>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your Name"
          />
          <Button title="Save" onPress={handleSave} />
          <Button title="Cancel" onPress={() => setEditing(false)} />
        </>
      ) : (
        <>
          <Text>Name: {user.displayName || 'Not set'}</Text>
          <Button title="Edit Profile" onPress={() => setEditing(true)} />
        </>
      )}

      <Text style={styles.bookingsHeader}>Your Bookings:</Text>

      {userBookings.length === 0 ? (
        <Text>You have no bookings yet.</Text>
      ) : (
        <FlatList
          data={userBookings}
          keyExtractor={(item) => item.id}
          renderItem={renderBooking}
          style={styles.bookingsList}
        />
      )}

      <Button title="Logout" onPress={handleLogout} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginVertical: 10,
  },
  bookingsHeader: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 30,
    marginBottom: 10,
  },
  bookingsList: { maxHeight: 200 },
  bookingCard: {
    backgroundColor: '#eeeeee',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  bookingHotelName: { fontWeight: 'bold', fontSize: 16 },
});
