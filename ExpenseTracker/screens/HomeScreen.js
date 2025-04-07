import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import BudgetProgress from '../components/BudgetProgress';
import RecentExpenses from '../components/RecentExpenses';

const HomeScreen = () => {
  const { userToken, signOut } = useContext(AuthContext);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Dashboard</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Monthly Budget</Text>
        <BudgetProgress />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recent Expenses</Text>
        <RecentExpenses />
      </View>

      <Button 
        title="Sign Out" 
        onPress={signOut}
        color="#FF3B30"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
});

export default HomeScreen;
