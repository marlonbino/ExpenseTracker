import { View, Text, StyleSheet, ScrollView } from 'react-native';
import BudgetProgress from '../../components/BudgetProgress';
import RecentExpenses from '../../components/RecentExpenses';

/**
 * The HomeScreen component is the main screen of the Expense Tracker app.
 * It displays a welcome message, budget overview, and recent expenses.
 * 
 * @returns {JSX.Element} - A React component that renders the HomeScreen.
 */
export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Welcome to Expense Tracker</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Budget Overview</Text>
        <BudgetProgress />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Expenses</Text>
        <RecentExpenses />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Income Overview</Text>
        <Text style={styles.sectionContent}>[Summary of recent income will go here]</Text>
      </View>
    </ScrollView>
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
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  sectionContent: {
    fontSize: 16,
    color: '#666',
  },
});