import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ReportsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Financial Reports</Text>

      <View style={styles.reportSection}>
        <Text style={styles.sectionTitle}>Spending by Category</Text>
        <Text style={styles.sectionContent}>[Chart/Graph for spending by category will go here]</Text>
      </View>

      <View style={styles.reportSection}>
        <Text style={styles.sectionTitle}>Income vs. Expenses</Text>
        <Text style={styles.sectionContent}>[Chart/Graph for income vs. expenses will go here]</Text>
      </View>

      <View style={styles.reportSection}>
        <Text style={styles.sectionTitle}>Monthly Summary</Text>
        <Text style={styles.sectionContent}>[Summary of income and expenses for the current month will go here]</Text>
      </View>

      <View style={styles.reportSection}>
        <Text style={styles.sectionTitle}>Annual Overview</Text>
        <Text style={styles.sectionContent}>[Overview of financial activity for the current year will go here]</Text>
      </View>
    </ScrollView>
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
  reportSection: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 16,
    color: '#666',
  },
});
