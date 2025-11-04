
import DateTimePicker from '@react-native-community/datetimepicker';
import { useContext, useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { AuthContext } from '../../context/AuthProvider';

export default function BookingScreen({ navigation, route }) {
  const { hotel } = route.params;
  const { user } = useContext(AuthContext);

  const [checkInDate, setCheckInDate] = useState(new Date());
  const [checkOutDate, setCheckOutDate] = useState(new Date(Date.now() + 86400000));
  const [rooms, setRooms] = useState(1);

  
  const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
  const totalCost = nights * hotel.pricePerNight;

  const validateBooking = () => {
    if (checkOutDate <= checkInDate) {
      Alert.alert('Invalid Dates', 'Check-out date must be after Check-in date.');
      return false;
    }
    if (rooms < 1) {
      Alert.alert('Invalid input', 'Number of rooms must be at least 1.');
      return false;
    }
    return true;
  };

  const handleBooking = () => {
    if (!user) {
      Alert.alert('Not Signed In', 'Please sign in to book a room.', [
        { text: 'OK', onPress: () => navigation.navigate('SignIn') },
      ]);
      return;
    }
    if (!validateBooking()) {
      return;
    }
    Alert.alert(
      'Confirm Booking',
      `Hotel: ${hotel.name}\nCheck-in: ${checkInDate.toDateString()}\nCheck-out: ${checkOutDate.toDateString()}\nRooms: ${rooms}\nTotal: $${totalCost}`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Confirm',
          onPress: () => {
            
            Alert.alert('Success', 'Your booking was successful!');
            navigation.navigate('Explore'); 
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.hotelName}>{hotel.name}</Text>
      <Text>Price per night: ${hotel.pricePerNight}</Text>

      <Text style={styles.label}>Check-In Date:</Text>
      <DateTimePicker
        value={checkInDate}
        mode="date"
        display="default"
        minimumDate={new Date()}
        onChange={(event, date) => date && setCheckInDate(date)}
      />

      <Text style={styles.label}>Check-Out Date:</Text>
      <DateTimePicker
        value={checkOutDate}
        mode="date"
        display="default"
        minimumDate={new Date(checkInDate.getTime() + 86400000)} 
        onChange={(event, date) => date && setCheckOutDate(date)}
      />

      <Text style={styles.label}>Number of Rooms:</Text>
      <View style={styles.roomSelector}>
        <Button title="-" onPress={() => setRooms(Math.max(1, rooms - 1))} />
        <Text style={styles.roomCount}>{rooms}</Text>
        <Button title="+" onPress={() => setRooms(rooms + 1)} />
      </View>

      <Text style={styles.total}>Total Cost: ${totalCost}</Text>
      <Button title="Book Now" onPress={handleBooking} disabled={!user} />
      {!user && <Text style={styles.signInWarning}>Sign in to enable booking</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  hotelName: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  label: { marginTop: 20, fontWeight: '600' },
  roomSelector: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  roomCount: { marginHorizontal: 20, fontSize: 18 },
  total: { marginTop: 20, fontSize: 18, fontWeight: 'bold' },
  signInWarning: { marginTop: 10, color: 'red', textAlign: 'center' },
});
