import { Link } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Index() {
  return (
    <View>
      <Link href="/profile/personal" asChild>
        <Button title='Go to personal'  />
        </Link>

      <Link href="/profile/bookings">
        <Text style={{ color: 'white' }}>Go to bookings</Text>
      </Link>
    </View>
  );
}
