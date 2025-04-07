import { View, Text, StyleSheet } from 'react-native';

export default function IncomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Income Management</Text>
      <Text style={styles.subtitle}>Track and manage your income sources</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
});
