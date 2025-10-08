import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AnalysisScreen() {
  // Mock data for demonstration
  const mockData = {
    monthlyTrends: [
      { month: 'Jan', projected: 3500, actual: 3200 },
      { month: 'Feb', projected: 3600, actual: 3400 },
      { month: 'Mar', projected: 3500, actual: 3800 },
      { month: 'Apr', projected: 3700, actual: 3600 },
      { month: 'May', projected: 3500, actual: 3300 },
      { month: 'Jun', projected: 3600, actual: 3500 },
    ],
    categoryPerformance: [
      { name: 'Groceries', projected: 800, actual: 750, efficiency: 93.8 },
      { name: 'Rent', projected: 1200, actual: 1200, efficiency: 100 },
      { name: 'Utilities', projected: 300, actual: 280, efficiency: 93.3 },
      { name: 'Entertainment', projected: 200, actual: 150, efficiency: 75 },
      { name: 'Transportation', projected: 400, actual: 350, efficiency: 87.5 },
    ],
    insights: [
      'You saved $300 this month compared to projected budget',
      'Groceries spending is 6.25% under budget',
      'Entertainment category shows 25% savings',
      'Utilities are well controlled at 93.3% efficiency',
    ]
  };

  const getAverageEfficiency = () => {
    const total = mockData.categoryPerformance.reduce((sum, cat) => sum + cat.efficiency, 0);
    return (total / mockData.categoryPerformance.length).toFixed(1);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Key Metrics */}
      <View style={styles.metricsContainer}>
        <View style={styles.metricCard}>
          <Ionicons name="trending-up" size={24} color="#51cf66" />
          <Text style={styles.metricLabel}>Avg Efficiency</Text>
          <Text style={styles.metricValue}>{getAverageEfficiency()}%</Text>
        </View>
        <View style={styles.metricCard}>
          <Ionicons name="calendar" size={24} color="#0078D7" />
          <Text style={styles.metricLabel}>Months Tracked</Text>
          <Text style={styles.metricValue}>{mockData.monthlyTrends.length}</Text>
        </View>
        <View style={styles.metricCard}>
          <Ionicons name="wallet" size={24} color="#ffd43b" />
          <Text style={styles.metricLabel}>Total Saved</Text>
          <Text style={styles.metricValue}>$1,200</Text>
        </View>
      </View>

      {/* Monthly Trends */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>📊 Monthly Trends</Text>
        <View style={styles.trendsContainer}>
          {mockData.monthlyTrends.map((month, index) => (
            <View key={index} style={styles.trendCard}>
              <Text style={styles.monthLabel}>{month.month}</Text>
              <View style={styles.trendBars}>
                <View style={styles.barContainer}>
                  <Text style={styles.barLabel}>Projected</Text>
                  <View style={styles.barBackground}>
                    <View 
                      style={[
                        styles.barFill, 
                        { 
                          width: '100%', 
                          backgroundColor: '#0078D7' 
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.barValue}>${month.projected}</Text>
                </View>
                <View style={styles.barContainer}>
                  <Text style={styles.barLabel}>Actual</Text>
                  <View style={styles.barBackground}>
                    <View 
                      style={[
                        styles.barFill, 
                        { 
                          width: `${(month.actual / month.projected) * 100}%`, 
                          backgroundColor: month.actual <= month.projected ? '#51cf66' : '#ff6b6b'
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.barValue}>${month.actual}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Category Performance */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>🏷️ Category Performance</Text>
        {mockData.categoryPerformance.map((category, index) => (
          <View key={index} style={styles.categoryCard}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={[
                styles.efficiencyText,
                { color: category.efficiency >= 90 ? '#51cf66' : '#ffd43b' }
              ]}>
                {category.efficiency}% efficient
              </Text>
            </View>
            <View style={styles.categoryDetails}>
              <Text style={styles.categoryAmount}>
                ${category.actual} / ${category.projected}
              </Text>
              <View style={styles.efficiencyBar}>
                <View 
                  style={[
                    styles.efficiencyFill,
                    { 
                      width: `${category.efficiency}%`,
                      backgroundColor: category.efficiency >= 90 ? '#51cf66' : '#ffd43b'
                    }
                  ]}
                />
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Insights */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>💡 Insights & Recommendations</Text>
        {mockData.insights.map((insight, index) => (
          <View key={index} style={styles.insightCard}>
            <Ionicons name="bulb" size={20} color="#ffd43b" />
            <Text style={styles.insightText}>{insight}</Text>
          </View>
        ))}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="download" size={24} color="#0078D7" />
          <Text style={styles.actionText}>Export Report</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="share" size={24} color="#0078D7" />
          <Text style={styles.actionText}>Share Analysis</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  metricsContainer: {
    flexDirection: 'row',
    padding: 20,
    justifyContent: 'space-between',
  },
  metricCard: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  metricLabel: {
    fontSize: 12,
    color: '#cccccc',
    marginTop: 8,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  sectionContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  trendsContainer: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 8,
  },
  trendCard: {
    marginBottom: 15,
  },
  monthLabel: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  trendBars: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  barContainer: {
    flex: 1,
    marginHorizontal: 5,
  },
  barLabel: {
    fontSize: 12,
    color: '#cccccc',
    marginBottom: 4,
  },
  barBackground: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    marginBottom: 4,
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  barValue: {
    fontSize: 12,
    color: '#ffffff',
    textAlign: 'center',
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
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  efficiencyText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  categoryDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryAmount: {
    fontSize: 14,
    color: '#cccccc',
    marginRight: 10,
    minWidth: 100,
  },
  efficiencyBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#333',
    borderRadius: 3,
  },
  efficiencyFill: {
    height: '100%',
    borderRadius: 3,
  },
  insightCard: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  insightText: {
    fontSize: 14,
    color: '#ffffff',
    marginLeft: 10,
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: 20,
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