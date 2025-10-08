import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Paragraph,
  Chip,
  DataTable,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import BudgetData from '../data/BudgetData';

const { width } = Dimensions.get('window');

const SummaryScreen = () => {
  const [budgetData] = useState(new BudgetData());
  const [currentMonth, setCurrentMonth] = useState(new Date().toLocaleString('default', { month: 'long' }));
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [categories, setCategories] = useState([]);
  const [monthlyData, setMonthlyData] = useState({});

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  useEffect(() => {
    loadData();
  }, [currentMonth, currentYear]);

  const loadData = async () => {
    await budgetData.loadData();
    const cats = budgetData.getCategoriesForMonth(currentMonth, currentYear);
    setCategories(cats);
    
    // Load all months data for overview
    const allMonths = budgetData.getAllMonths();
    const monthlyOverview = {};
    allMonths.forEach(month => {
      const [monthName, year] = month.split('_');
      monthlyOverview[month] = {
        projected: budgetData.getTotalProjected(monthName, parseInt(year)),
        actual: budgetData.getTotalActual(monthName, parseInt(year)),
        remaining: budgetData.getRemainingBudget(monthName, parseInt(year))
      };
    });
    setMonthlyData(monthlyOverview);
  };

  const getCategoryData = (catName) => {
    return budgetData.getCategoryTotal(currentMonth, currentYear, catName);
  };

  const getTotalProjected = () => {
    return budgetData.getTotalProjected(currentMonth, currentYear);
  };

  const getTotalActual = () => {
    return budgetData.getTotalActual(currentMonth, currentYear);
  };

  const getRemainingBudget = () => {
    return budgetData.getRemainingBudget(currentMonth, currentYear);
  };

  const getBudgetStatus = () => {
    const remaining = getRemainingBudget();
    if (remaining > 0) {
      return { status: 'Under Budget', color: '#51cf66', icon: 'checkmark-circle' };
    } else if (remaining < 0) {
      return { status: 'Over Budget', color: '#ff6b6b', icon: 'warning' };
    } else {
      return { status: 'On Target', color: '#ffd43b', icon: 'checkmark' };
    }
  };

  const budgetStatus = getBudgetStatus();

  return (
    <LinearGradient
      colors={['#0d1117', '#1a1a1a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Current Month Summary */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>
              {currentMonth} {currentYear} Summary
            </Title>
            
            <View style={styles.statusContainer}>
              <Ionicons 
                name={budgetStatus.icon} 
                size={24} 
                color={budgetStatus.color} 
              />
              <Text style={[styles.statusText, { color: budgetStatus.color }]}>
                {budgetStatus.status}
              </Text>
            </View>

            <View style={styles.summaryGrid}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Projected</Text>
                <Text style={styles.summaryValue}>
                  ${getTotalProjected().toFixed(2)}
                </Text>
              </View>
              
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Actual</Text>
                <Text style={styles.summaryValue}>
                  ${getTotalActual().toFixed(2)}
                </Text>
              </View>
              
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Remaining</Text>
                <Text style={[
                  styles.summaryValue,
                  { color: getRemainingBudget() >= 0 ? '#51cf66' : '#ff6b6b' }
                ]}>
                  ${getRemainingBudget().toFixed(2)}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Categories Breakdown */}
        {categories.length > 0 && (
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.title}>Categories Breakdown</Title>
              <DataTable>
                <DataTable.Header>
                  <DataTable.Title textStyle={styles.tableHeader}>Category</DataTable.Title>
                  <DataTable.Title numeric textStyle={styles.tableHeader}>Projected</DataTable.Title>
                  <DataTable.Title numeric textStyle={styles.tableHeader}>Actual</DataTable.Title>
                  <DataTable.Title numeric textStyle={styles.tableHeader}>Remaining</DataTable.Title>
                </DataTable.Header>

                {categories.map((cat, index) => {
                  const [projected, actual] = getCategoryData(cat);
                  const remaining = projected - actual;
                  return (
                    <DataTable.Row key={index}>
                      <DataTable.Cell textStyle={styles.tableCell}>{cat}</DataTable.Cell>
                      <DataTable.Cell numeric textStyle={styles.tableCell}>
                        ${projected.toFixed(2)}
                      </DataTable.Cell>
                      <DataTable.Cell numeric textStyle={styles.tableCell}>
                        ${actual.toFixed(2)}
                      </DataTable.Cell>
                      <DataTable.Cell 
                        numeric 
                        textStyle={[
                          styles.tableCell,
                          { color: remaining >= 0 ? '#51cf66' : '#ff6b6b' }
                        ]}
                      >
                        ${remaining.toFixed(2)}
                      </DataTable.Cell>
                    </DataTable.Row>
                  );
                })}
              </DataTable>
            </Card.Content>
          </Card>
        )}

        {/* Monthly Overview */}
        {Object.keys(monthlyData).length > 0 && (
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.title}>Monthly Overview</Title>
              <DataTable>
                <DataTable.Header>
                  <DataTable.Title textStyle={styles.tableHeader}>Month</DataTable.Title>
                  <DataTable.Title numeric textStyle={styles.tableHeader}>Projected</DataTable.Title>
                  <DataTable.Title numeric textStyle={styles.tableHeader}>Actual</DataTable.Title>
                  <DataTable.Title numeric textStyle={styles.tableHeader}>Status</DataTable.Title>
                </DataTable.Header>

                {Object.entries(monthlyData).map(([month, data], index) => {
                  const [monthName, year] = month.split('_');
                  const status = data.remaining >= 0 ? '✓' : '⚠';
                  const statusColor = data.remaining >= 0 ? '#51cf66' : '#ff6b6b';
                  
                  return (
                    <DataTable.Row key={index}>
                      <DataTable.Cell textStyle={styles.tableCell}>
                        {monthName} {year}
                      </DataTable.Cell>
                      <DataTable.Cell numeric textStyle={styles.tableCell}>
                        ${data.projected.toFixed(2)}
                      </DataTable.Cell>
                      <DataTable.Cell numeric textStyle={styles.tableCell}>
                        ${data.actual.toFixed(2)}
                      </DataTable.Cell>
                      <DataTable.Cell 
                        numeric 
                        textStyle={[styles.tableCell, { color: statusColor }]}
                      >
                        {status}
                      </DataTable.Cell>
                    </DataTable.Row>
                  );
                })}
              </DataTable>
            </Card.Content>
          </Card>
        )}

        {/* Quick Stats */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Quick Stats</Title>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Ionicons name="trending-up" size={20} color="#51cf66" />
                <Text style={styles.statLabel}>Best Month</Text>
                <Text style={styles.statValue}>
                  {Object.entries(monthlyData).length > 0 
                    ? Object.entries(monthlyData)
                        .sort(([,a], [,b]) => b.remaining - a.remaining)[0][0]
                        .split('_')[0]
                    : 'N/A'
                  }
                </Text>
              </View>
              
              <View style={styles.statItem}>
                <Ionicons name="trending-down" size={20} color="#ff6b6b" />
                <Text style={styles.statLabel}>Needs Attention</Text>
                <Text style={styles.statValue}>
                  {Object.entries(monthlyData).length > 0 
                    ? Object.entries(monthlyData)
                        .filter(([,data]) => data.remaining < 0).length
                    : 0
                  } months
                </Text>
              </View>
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
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusText: {
    marginLeft: 8,
    fontSize: 18,
    fontWeight: 'bold',
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryLabel: {
    color: '#cccccc',
    fontSize: 14,
    marginBottom: 4,
  },
  summaryValue: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tableHeader: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  tableCell: {
    color: '#ffffff',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#cccccc',
    fontSize: 12,
    marginTop: 4,
  },
  statValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 2,
  },
});

export default SummaryScreen;


