import { View, Text, Button } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import { useRouter } from 'expo-router';

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24 }}>Dashboard</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}