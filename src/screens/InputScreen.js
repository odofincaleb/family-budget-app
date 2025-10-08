import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  Title,
  Paragraph,
  Divider,
  Chip,
  FAB,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import BudgetData from '../data/BudgetData';

const InputScreen = () => {
  const [budgetData] = useState(new BudgetData());
  const [currentMonth, setCurrentMonth] = useState(new Date().toLocaleString('default', { month: 'long' }));
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [category, setCategory] = useState('');
  const [projectedAmount, setProjectedAmount] = useState('');
  const [actualAmount, setActualAmount] = useState('');
  const [categories, setCategories] = useState([]);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  useEffect(() => {
    loadCategories();
  }, [currentMonth, currentYear]);

  const loadCategories = async () => {
    await budgetData.loadData();
    const cats = budgetData.getCategoriesForMonth(currentMonth, currentYear);
    setCategories(cats);
  };

  const addCategory = async () => {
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

    await budgetData.addCategory(currentMonth, currentYear, category.trim(), projected, actual);
    setCategory('');
    setProjectedAmount('');
    setActualAmount('');
    loadCategories();
    Alert.alert('Success', 'Category added successfully!');
  };

  const deleteCategory = async (catName) => {
    Alert.alert(
      'Delete Category',
      `Are you sure you want to delete "${catName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await budgetData.deleteCategory(currentMonth, currentYear, catName);
            loadCategories();
          }
        }
      ]
    );
  };

  const getCategoryData = (catName) => {
    return budgetData.getCategoryTotal(currentMonth, currentYear, catName);
  };

  return (
    <LinearGradient
      colors={['#0d1117', '#1a1a1a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Add Budget Category</Title>
            
            {/* Month/Year Selection */}
            <View style={styles.row}>
              <Text style={styles.label}>Month:</Text>
              <Chip
                selected={true}
                style={styles.chip}
                onPress={() => {}}
              >
                {currentMonth}
              </Chip>
            </View>
            
            <View style={styles.row}>
              <Text style={styles.label}>Year:</Text>
              <Chip
                selected={true}
                style={styles.chip}
                onPress={() => {}}
              >
                {currentYear}
              </Chip>
            </View>

            <Divider style={styles.divider} />

            {/* Input Fields */}
            <TextInput
              label="Category Name"
              value={category}
              onChangeText={setCategory}
              style={styles.input}
              mode="outlined"
            />

            <TextInput
              label="Projected Amount ($)"
              value={projectedAmount}
              onChangeText={setProjectedAmount}
              keyboardType="numeric"
              style={styles.input}
              mode="outlined"
            />

            <TextInput
              label="Actual Amount ($) - Optional"
              value={actualAmount}
              onChangeText={setActualAmount}
              keyboardType="numeric"
              style={styles.input}
              mode="outlined"
            />

            <Button
              mode="contained"
              onPress={addCategory}
              style={styles.addButton}
              labelStyle={styles.buttonLabel}
            >
              Add Category
            </Button>
          </Card.Content>
        </Card>

        {/* Current Categories */}
        {categories.length > 0 && (
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.title}>Current Categories</Title>
              {categories.map((cat, index) => {
                const [projected, actual] = getCategoryData(cat);
                return (
                  <Card key={index} style={styles.categoryCard}>
                    <Card.Content>
                      <View style={styles.categoryHeader}>
                        <Text style={styles.categoryName}>{cat}</Text>
                        <Button
                          mode="text"
                          onPress={() => deleteCategory(cat)}
                          textColor="#ff6b6b"
                        >
                          Delete
                        </Button>
                      </View>
                      <View style={styles.amountRow}>
                        <Text style={styles.amountLabel}>Projected: ${projected.toFixed(2)}</Text>
                        <Text style={styles.amountLabel}>Actual: ${actual.toFixed(2)}</Text>
                      </View>
                    </Card.Content>
                  </Card>
                );
              })}
            </Card.Content>
          </Card>
        )}

        {/* Summary */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Month Summary</Title>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Projected:</Text>
              <Text style={styles.summaryValue}>
                ${budgetData.getTotalProjected(currentMonth, currentYear).toFixed(2)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Actual:</Text>
              <Text style={styles.summaryValue}>
                ${budgetData.getTotalActual(currentMonth, currentYear).toFixed(2)}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Remaining:</Text>
              <Text style={[
                styles.summaryValue,
                { color: budgetData.getRemainingBudget(currentMonth, currentYear) >= 0 ? '#51cf66' : '#ff6b6b' }
              ]}>
                ${budgetData.getRemainingBudget(currentMonth, currentYear).toFixed(2)}
              </Text>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#1a1a1a',
    borderColor: '#333',
    borderWidth: 1,
  },
  title: {
    color: '#ffffff',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    color: '#ffffff',
    marginRight: 12,
    fontSize: 16,
  },
  chip: {
    backgroundColor: '#0078D7',
  },
  divider: {
    marginVertical: 16,
    backgroundColor: '#333',
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#2d2d2d',
  },
  addButton: {
    marginTop: 8,
    backgroundColor: '#0078D7',
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  categoryCard: {
    marginBottom: 8,
    backgroundColor: '#2d2d2d',
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryName: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  amountLabel: {
    color: '#cccccc',
    fontSize: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    color: '#ffffff',
    fontSize: 16,
  },
  summaryValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default InputScreen;


