import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SummaryScreen() {
  // Mock data for demonstration
  const mockData = {
    totalProjected: 3500,
    totalActual: 3200,
    categories: [
      { name: 'Groceries', projected: 800, actual: 750, remaining: 50 },
      { name: 'Rent', projected: 1200, actual: 1200, remaining: 0 },
      { name: 'Utilities', projected: 300, actual: 280, remaining: 20 },
      { name: 'Entertainment', projected: 200, actual: 150, remaining: 50 },
      { name: 'Transportation', projected: 400, actual: 350, remaining: 50 },
      { name: 'Miscellaneous', projected: 600, actual: 470, remaining: 130 },
    ]
  };

  const getTotalRemaining = () => {
    return mockData.totalProjected - mockData.totalActual;
  };

  const getBudgetStatus = () => {
    const remaining = getTotalRemaining();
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
    <ScrollView style={styles.container}>
      {/* Status Card */}
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <Ionicons name={budgetStatus.icon} size={32} color={budgetStatus.color} />
          <Text style={[styles.statusText, { color: budgetStatus.color }]}>
            {budgetStatus.status}
          </Text>
        </View>
      </View>

      {/* Summary Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Projected</Text>
          <Text style={styles.statValue}>${mockData.totalProjected.toFixed(2)}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Actual</Text>
          <Text style={styles.statValue}>${mockData.totalActual.toFixed(2)}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Remaining</Text>
          <Text style={[
            styles.statValue,
            { color: getTotalRemaining() >= 0 ? '#51cf66' : '#ff6b6b' }
          ]}>
            ${getTotalRemaining().toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Categories Breakdown */}
      <View style={styles.categoriesContainer}>
        <Text style={styles.sectionTitle}>Categories Breakdown</Text>
        {mockData.categories.map((category, index) => (
          <View key={index} style={styles.categoryCard}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={[
                styles.remainingAmount,
                { color: category.remaining >= 0 ? '#51cf66' : '#ff6b6b' }
              ]}>
                ${category.remaining.toFixed(2)}
              </Text>
            </View>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { 
                      width: `${Math.min((category.actual / category.projected) * 100, 100)}%`,
                      backgroundColor: category.actual > category.projected ? '#ff6b6b' : '#51cf66'
                    }
                  ]}
                />
              </View>
              <Text style={styles.progressText}>
                ${category.actual.toFixed(2)} / ${category.projected.toFixed(2)}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="add-circle" size={24} color="#0078D7" />
            <Text style={styles.actionText}>Add Category</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="analytics" size={24} color="#0078D7" />
            <Text style={styles.actionText}>View Analytics</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  statusCard: {
    backgroundColor: '#1a1a1a',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 15,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#cccccc',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: 'bold',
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
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryName: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  remainingAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#333',
    borderRadius: 3,
    marginRight: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#cccccc',
    minWidth: 80,
  },
  actionsContainer: {
    padding: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  actionText: {
    color: '#0078D7',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 5,
  },
});