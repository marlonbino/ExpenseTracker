import { Redirect, Slot, Stack } from 'expo-router';
import { AuthProvider, AuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';

function AuthStatusProvider() {
  const { userToken, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  if (!userToken) {
    return <Redirect href="/welcome" />;
  }

  return <Slot />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AuthStatusProvider />
    </AuthProvider>
  );
}
