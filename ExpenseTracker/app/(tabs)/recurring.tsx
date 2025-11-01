import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const recurringExpenses = [
  { id: '1', name: 'Netflix Subscription', amount: 15.99, frequency: 'Monthly' },
  { id: '2', name: 'Gym Membership', amount: 40.00, frequency: 'Monthly' },
  { id: '3', name: 'Rent', amount: 1200.00, frequency: 'Monthly' },
];

/**
 * The RecurringExpensesScreen component is the screen for managing recurring expenses.
 * 
 * @returns {JSX.Element} - A React component that renders the RecurringExpensesScreen.
 */
export default function RecurringExpensesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recurring Expenses</Text>
      <FlatList
        data={recurringExpenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.expenseItem}>
            <View>
              <Text style={styles.expenseName}>{item.name}</Text>
              <Text style={styles.expenseDetails}>{`$${item.amount.toFixed(2)} / ${item.frequency}`}</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add Recurring Expense</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  expenseName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  expenseDetails: {
    fontSize: 14,
    color: '#666',
  },
  editButton: {
    backgroundColor: '#E0E0E0',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  editButtonText: {
    color: '#333',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
