import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';

interface TabIconProps {
  color: string;
}

export default function TabsLayout() {
  const { signOut } = useContext(AuthContext);
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.replace('/welcome');
  };

  return (
    <Tabs
      screenOptions={{
      }}
    >
    </Tabs>
  );
}
