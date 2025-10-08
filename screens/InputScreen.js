import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function InputScreen() {
  const [category, setCategory] = useState('');
  const [projectedAmount, setProjectedAmount] = useState('');
  const [actualAmount, setActualAmount] = useState('');
  const [categories, setCategories] = useState([]);

  const addCategory = () => {
    if (!category.trim() || !projectedAmount.trim()) {
      Alert.alert('Error', 'Please fill in category and projected amount');
      return;
    }

    const projected = parseFloat(projectedAmount);
    const actual = parseFloat(actualAmount) || 0;

    if (isNaN(projected) || projected < 0) {
      Alert.alert('Error', 'Please enter a valid projected amount');
      return;
    }

    const newCategory = {
      id: Date.now().toString(),
      name: category.trim(),
      projected: projected,
      actual: actual,
    };

    setCategories([...categories, newCategory]);
    setCategory('');
    setProjectedAmount('');
    setActualAmount('');
    Alert.alert('Success', 'Category added successfully!');
  };

  const deleteCategory = (id) => {
    Alert.alert(
      'Delete Category',
      'Are you sure you want to delete this category?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setCategories(categories.filter(cat => cat.id !== id));
          }
        }
      ]
    );
  };

  const getTotalProjected = () => {
    return categories.reduce((sum, cat) => sum + cat.projected, 0);
  };

  const getTotalActual = () => {
    return categories.reduce((sum, cat) => sum + cat.actual, 0);
  };

  const getRemaining = () => {
    return getTotalProjected() - getTotalActual();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category Name</Text>
          <TextInput
            style={styles.input}
            value={category}
            onChangeText={setCategory}
            placeholder="e.g., Groceries, Rent, Utilities"
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Projected Amount ($)</Text>
          <TextInput
            style={styles.input}
            value={projectedAmount}
            onChangeText={setProjectedAmount}
            keyboardType="numeric"
            placeholder="0.00"
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Actual Amount ($) - Optional</Text>
          <TextInput
            style={styles.input}
            value={actualAmount}
            onChangeText={setActualAmount}
            keyboardType="numeric"
            placeholder="0.00"
            placeholderTextColor="#666"
          />
        </View>

        <TouchableOpacity style={styles.addButton} onPress={addCategory}>
          <Ionicons name="add-circle" size={24} color="#fff" />
          <Text style={styles.addButtonText}>Add Category</Text>
        </TouchableOpacity>
      </View>

      {/* Categories List */}
      {categories.length > 0 && (
        <View style={styles.categoriesContainer}>
          <Text style={styles.sectionTitle}>Current Categories</Text>
          {categories.map((cat) => (
            <View key={cat.id} style={styles.categoryCard}>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{cat.name}</Text>
                <View style={styles.amountRow}>
                  <Text style={styles.amountText}>Projected: ${cat.projected.toFixed(2)}</Text>
                  <Text style={styles.amountText}>Actual: ${cat.actual.toFixed(2)}</Text>
                </View>
                <Text style={styles.remainingText}>
                  Remaining: ${(cat.projected - cat.actual).toFixed(2)}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteCategory(cat.id)}
              >
                <Ionicons name="trash" size={20} color="#ff6b6b" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Summary */}
      {categories.length > 0 && (
        <View style={styles.summaryContainer}>
          <Text style={styles.sectionTitle}>Budget Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Projected:</Text>
            <Text style={styles.summaryValue}>${getTotalProjected().toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Actual:</Text>
            <Text style={styles.summaryValue}>${getTotalActual().toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Remaining:</Text>
            <Text style={[
              styles.summaryValue,
              { color: getRemaining() >= 0 ? '#51cf66' : '#ff6b6b' }
            ]}>
              ${getRemaining().toFixed(2)}
            </Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  formContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    color: '#ffffff',
  },
  addButton: {
    backgroundColor: '#0078D7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  categoriesContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  categoryCard: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  amountText: {
    fontSize: 14,
    color: '#cccccc',
  },
  remainingText: {
    fontSize: 14,
    color: '#51cf66',
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 10,
  },
  summaryContainer: {
    backgroundColor: '#1a1a1a',
    margin: 20,
    padding: 20,
    borderRadius: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#ffffff',
  },
  summaryValue: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
});