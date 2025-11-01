import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const incomeEntries = [
  { id: '1', source: 'Salary', amount: 3000, date: '2023-10-26' },
  { id: '2', source: 'Freelance Work', amount: 500, date: '2023-10-20' },
  { id: '3', source: 'Investment Dividends', amount: 100, date: '2023-10-15' },
];

export default function IncomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Income Management</Text>
      <FlatList
        data={incomeEntries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.incomeItem}>
            <View>
              <Text style={styles.incomeSource}>{item.source}</Text>
              <Text style={styles.incomeDetails}>{`$${item.amount.toFixed(2)} on ${item.date}`}</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add Income</Text>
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
  incomeItem: {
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
  incomeSource: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  incomeDetails: {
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
