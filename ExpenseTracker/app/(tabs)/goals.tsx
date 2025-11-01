import { View, Text, StyleSheet, FlatList, TouchableOpacity, ProgressBarAndroid } from 'react-native';

const financialGoals = [
  { id: '1', name: 'Save for a new car', targetAmount: 20000, savedAmount: 5000 },
  { id: '2', name: 'Down payment for a house', targetAmount: 50000, savedAmount: 15000 },
  { id: '3', name: 'Vacation to Hawaii', targetAmount: 3000, savedAmount: 1000 },
];

/**
 * The FinancialGoalsScreen component is the screen for managing financial goals.
 * 
 * @returns {JSX.Element} - A React component that renders the FinancialGoalsScreen.
 */
export default function FinancialGoalsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Financial Goals</Text>
      <FlatList
        data={financialGoals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.goalItem}>
            <View>
              <Text style={styles.goalName}>{item.name}</Text>
              <Text style={styles.goalDetails}>{`$${item.savedAmount.toFixed(2)} / $${item.targetAmount.toFixed(2)}`}</Text>
              <ProgressBarAndroid
                styleAttr="Horizontal"
                indeterminate={false}
                progress={item.savedAmount / item.targetAmount}
                color="#4CAF50"
                style={styles.progressBar}
              />
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add Financial Goal</Text>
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
  goalItem: {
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
  goalName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  goalDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  progressBar: {
    width: 150,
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
