import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const RecentExpenses = () => {
  // Sample data - replace with actual data from your backend
  const expenses = [
    { id: '1', category: 'Food', amount: 25.50, date: '2025-04-01' },
    { id: '2', category: 'Transport', amount: 15.00, date: '2025-04-02' },
    { id: '3', category: 'Entertainment', amount: 50.00, date: '2025-04-03' },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.amount}>${item.amount.toFixed(2)}</Text>
      <Text style={styles.date}>{item.date}</Text>
    </View>
  );

  return (
    <FlatList
      data={expenses}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      ListEmptyComponent={
        <Text style={styles.emptyText}>No recent expenses</Text>
      }
    />
  );
};

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  category: {
    fontSize: 16,
    fontWeight: '500',
  },
  amount: {
    fontSize: 16,
    color: '#FF3B30',
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    marginVertical: 20,
    color: '#666',
  },
});

export default RecentExpenses;
