import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert, TextInput, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import axios from 'axios';
import { API_URL } from '../../config';

interface Expense {
  id: number;
  amount: number;
  description: string;
  category: string;
  date: string;
  source?: 'manual' | 'mpesa' | 'airtel';
}

interface MpesaTransaction {
  transaction_id: number;
  amount: number;
  reference?: string;
  timestamp: string;
}

const categories = [
  'Chakula (Food)', 
  'Usafiri (Transport)', 
  'Nyumba (Housing)', 
  'Matumizi (Utilities)', 
  'Burudani (Entertainment)', 
  'Nyingine (Other)'
];

export default function ExpensesScreen() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editMode, setEditMode] = useState<'add' | 'edit' | null>(null);
  const [currentExpense, setCurrentExpense] = useState<Partial<Expense>>({
    id: 0,
    amount: 0,
    description: '',
    category: 'Food'
  });
  const [showMpesaSync, setShowMpesaSync] = useState(false);

  const fetchMpesaTransactions = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/mpesa/transactions/`);
      return response.data.map((tx: MpesaTransaction) => ({
        id: tx.transaction_id,
        amount: tx.amount,
        description: tx.reference || 'M-Pesa Transaction',
        category: 'Nyingine (Other)',
        date: tx.timestamp,
        source: 'mpesa'
      }));
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch M-Pesa transactions');
      return [];
    }
  };

  const fetchExpenses = async () => {
    try {
      const [manualExpenses, mpesaExpenses] = await Promise.all([
        axios.get(`${API_URL}/api/expenses/`),
        fetchMpesaTransactions()
      ]);
      setExpenses([...manualExpenses.data, ...mpesaExpenses]);
      setLoading(false);
    } catch (error) {
      setError('Failed to load expenses');
      setLoading(false);
    }
  };

  const handleFormSubmit = async () => {
    const { id, amount, description, category } = currentExpense;
    
    if (!amount || amount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (!description?.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }

    setLoading(true);
    try {
      if (editMode === 'edit' && id) {
        await axios.put(`${API_URL}/api/expenses/${id}/`, {
          amount,
          description: description.trim(),
          category
        });
      } else {
        await axios.post(`${API_URL}/api/expenses/`, {
          amount,
          description: description?.trim(),
          category
        });
      }
      setEditMode(null);
      await fetchExpenses();
    } catch (error) {
      Alert.alert('Error', `Failed to ${editMode} expense`);
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = (id: number) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => deleteExpense(id) }
      ]
    );
  };

  const deleteExpense = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/api/expenses/${id}/`);
      setExpenses(expenses.filter(expense => expense.id !== id));
    } catch (error) {
      Alert.alert('Error', 'Failed to delete expense');
    }
  };

  const renderExpenseItem = ({ item }: { item: Expense }) => (
    <View style={styles.expenseItem}>
      <View style={styles.expenseInfo}>
        <Text style={styles.expenseCategory}>{item.category}</Text>
        <Text style={styles.expenseDescription}>
          {item.description}
          {item.source && (
            <Text style={styles.expenseSource}> ({item.source})</Text>
          )}
        </Text>
        <Text style={styles.expenseAmount}>Ksh {item.amount.toFixed(2)}</Text>
        <Text style={styles.expenseDate}>{new Date(item.date).toLocaleDateString()}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => {
          setCurrentExpense(item);
          setEditMode('edit');
        }}>
          <Icon name="edit" size={24} color="#4CAF50" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => confirmDelete(item.id)}>
          <Icon name="delete" size={24} color="#ff4444" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderForm = () => (
    <ScrollView style={styles.formContainer}>
      <Text style={styles.title}>
        {editMode === 'edit' ? 'Edit Expense' : 'Add New Expense'}
      </Text>

      <Text style={styles.label}>Amount</Text>
      <TextInput
        style={styles.input}
        placeholder="0.00"
        value={currentExpense.amount?.toString() || ''}
        onChangeText={text => setCurrentExpense(prev => ({
          ...prev,
          amount: parseFloat(text) || 0
        }))}
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter description"
        value={currentExpense.description}
        onChangeText={text => setCurrentExpense(prev => ({
          ...prev,
          description: text
        }))}
        multiline
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              currentExpense.category === cat && styles.selectedCategory
            ]}
            onPress={() => setCurrentExpense(prev => ({
              ...prev,
              category: cat
            }))}
          >
            <Text style={currentExpense.category === cat ? 
              styles.selectedCategoryText : styles.categoryText}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.formButtons}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => setEditMode(null)}
        >
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleFormSubmit}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Saving...' : 'Save Expense'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  if (loading && !editMode) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4CAF50" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity onPress={fetchExpenses}>
          <Text style={styles.retry}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {editMode ? renderForm() : (
        <>
          <View style={styles.header}>
            <Text style={styles.title}>Matumizi (Expenses)</Text>
            <View style={styles.headerButtons}>
              <TouchableOpacity 
                style={styles.syncButton}
                onPress={() => setShowMpesaSync(true)}
              >
                <Icon name="sync" size={20} color="white" />
                <Text style={styles.syncButtonText}>Sync M-Pesa</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={() => {
                  setCurrentExpense({
                    id: 0,
                    amount: 0,
                    description: '',
                    category: 'Food'
                  });
                  setEditMode('add');
                }}
              >
                <Icon name="add" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>

          <FlatList
            data={expenses}
            renderItem={renderExpenseItem}
            keyExtractor={item => item.id.toString()}
            ListEmptyComponent={<Text style={styles.empty}>No expenses recorded yet</Text>}
          />
          {showMpesaSync && (
            <MpesaSyncModal 
              onClose={() => setShowMpesaSync(false)}
              onSync={() => {
                fetchExpenses();
                setShowMpesaSync(false);
              }}
            />
          )}
        </>
      )}
    </View>
  );
}

  const MpesaSyncModal = ({ 
    onClose, 
    onSync 
  }: { 
    onClose: () => void, 
    onSync: () => void 
  }) => (
    <View style={styles.modalContainer}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Sync M-Pesa Transactions</Text>
        <Text style={styles.modalText}>
          This will fetch your latest M-Pesa transactions and add them to your expenses.
        </Text>
        <View style={styles.modalButtons}>
          <TouchableOpacity
            style={[styles.modalButton, styles.cancelButton]}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modalButton, styles.submitButton]}
            onPress={() => {
              onSync();
            }}
          >
            <Text style={styles.buttonText}>Sync Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  formContainer: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  syncButton: {
    backgroundColor: '#FF9900',
    borderRadius: 25,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  syncButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 25,
    padding: 10,
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 2,
  },
  expenseInfo: {
    flex: 1,
  },
  expenseCategory: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  expenseDescription: {
    fontSize: 14,
    color: '#666',
    marginVertical: 4,
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  expenseDate: {
    fontSize: 12,
    color: '#999',
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: '#ff4444',
    marginBottom: 10,
  },
  retry: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 20,
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  categoryButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    pointerEvents: 'auto',
  },
  selectedCategory: {
    backgroundColor: '#4CAF50',
  },
  categoryText: {
    color: '#666',
  },
  selectedCategoryText: {
    color: 'white',
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#ff4444',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  expenseSource: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    padding: 10,
    borderRadius: 5,
    width: '48%',
    alignItems: 'center',
  },
});
