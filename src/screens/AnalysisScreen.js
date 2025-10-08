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
  SegmentedButtons,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import BudgetData from '../data/BudgetData';

const { width } = Dimensions.get('window');

const AnalysisScreen = () => {
  const [budgetData] = useState(new BudgetData());
  const [chartType, setChartType] = useState('trends');
  const [monthlyTrends, setMonthlyTrends] = useState(null);
  const [categoryPerformance, setCategoryPerformance] = useState(null);

  useEffect(() => {
    loadChartData();
  }, []);

  const loadChartData = async () => {
    await budgetData.loadData();
    
    // Load monthly trends data
    const trends = budgetData.getMonthlyTrends();
    setMonthlyTrends(trends);
    
    // Load category performance data
    const performance = budgetData.getCategoryPerformance();
    setCategoryPerformance(performance);
  };

  const chartConfig = {
    backgroundColor: '#1a1a1a',
    backgroundGradientFrom: '#1a1a1a',
    backgroundGradientTo: '#2d2d2d',
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(0, 120, 215, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#0078D7',
    },
  };

  const renderMonthlyTrendsChart = () => {
    if (!monthlyTrends || monthlyTrends.months.length === 0) {
      return (
        <Card style={styles.chartCard}>
          <Card.Content>
            <Text style={styles.noDataText}>No data available for trends analysis</Text>
          </Card.Content>
        </Card>
      );
    }

    const data = {
      labels: monthlyTrends.months,
      datasets: [
        {
          data: monthlyTrends.projected,
          color: (opacity = 1) => `rgba(0, 120, 215, ${opacity})`,
          strokeWidth: 3,
        },
        {
          data: monthlyTrends.actual,
          color: (opacity = 1) => `rgba(81, 207, 102, ${opacity})`,
          strokeWidth: 3,
        },
      ],
      legend: ['Projected', 'Actual'],
    };

    return (
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Monthly Trends</Title>
          <LineChart
            data={data}
            width={width - 64}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        </Card.Content>
      </Card>
    );
  };

  const renderCategoryPerformanceChart = () => {
    if (!categoryPerformance || categoryPerformance.categories.length === 0) {
      return (
        <Card style={styles.chartCard}>
          <Card.Content>
            <Text style={styles.noDataText}>No data available for category analysis</Text>
          </Card.Content>
        </Card>
      );
    }

    const data = {
      labels: categoryPerformance.categories,
      datasets: [
        {
          data: categoryPerformance.projected,
        },
      ],
    };

    return (
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Category Performance</Title>
          <BarChart
            data={data}
            width={width - 64}
            height={220}
            chartConfig={chartConfig}
            style={styles.chart}
            fromZero
          />
        </Card.Content>
      </Card>
    );
  };

  const renderPieChart = () => {
    if (!categoryPerformance || categoryPerformance.categories.length === 0) {
      return (
        <Card style={styles.chartCard}>
          <Card.Content>
            <Text style={styles.noDataText}>No data available for pie chart</Text>
          </Card.Content>
        </Card>
      );
    }

    const data = categoryPerformance.categories.map((category, index) => ({
      name: category,
      population: categoryPerformance.actual[index],
      color: `hsl(${(index * 360) / categoryPerformance.categories.length}, 70%, 50%)`,
      legendFontColor: '#ffffff',
      legendFontSize: 12,
    }));

    return (
      <Card style={styles.chartCard}>
        <Card.Content>
          <Title style={styles.chartTitle}>Spending Distribution</Title>
          <PieChart
            data={data}
            width={width - 64}
            height={220}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
            style={styles.chart}
          />
        </Card.Content>
      </Card>
    );
  };

  const renderCurrentChart = () => {
    switch (chartType) {
      case 'trends':
        return renderMonthlyTrendsChart();
      case 'categories':
        return renderCategoryPerformanceChart();
      case 'distribution':
        return renderPieChart();
      default:
        return renderMonthlyTrendsChart();
    }
  };

  return (
    <LinearGradient
      colors={['#0d1117', '#1a1a1a']}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Chart Type Selector */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Analysis Type</Title>
            <SegmentedButtons
              value={chartType}
              onValueChange={setChartType}
              buttons={[
                { value: 'trends', label: 'Trends' },
                { value: 'categories', label: 'Categories' },
                { value: 'distribution', label: 'Distribution' },
              ]}
              style={styles.segmentedButtons}
            />
          </Card.Content>
        </Card>

        {/* Chart */}
        {renderCurrentChart()}

        {/* Insights */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Insights</Title>
            {monthlyTrends && monthlyTrends.months.length > 0 && (
              <View style={styles.insightContainer}>
                <Text style={styles.insightText}>
                  📊 You have data for {monthlyTrends.months.length} months
                </Text>
                <Text style={styles.insightText}>
                  💰 Total projected: ${monthlyTrends.projected.reduce((a, b) => a + b, 0).toFixed(2)}
                </Text>
                <Text style={styles.insightText}>
                  💸 Total actual: ${monthlyTrends.actual.reduce((a, b) => a + b, 0).toFixed(2)}
                </Text>
                <Text style={styles.insightText}>
                  📈 Average monthly spending: ${(monthlyTrends.actual.reduce((a, b) => a + b, 0) / monthlyTrends.actual.length).toFixed(2)}
                </Text>
              </View>
            )}
            
            {categoryPerformance && categoryPerformance.categories.length > 0 && (
              <View style={styles.insightContainer}>
                <Text style={styles.insightText}>
                  🏷️ You have {categoryPerformance.categories.length} budget categories
                </Text>
                <Text style={styles.insightText}>
                  📊 Top category: {categoryPerformance.categories[
                    categoryPerformance.actual.indexOf(Math.max(...categoryPerformance.actual))
                  ] || 'N/A'}
                </Text>
              </View>
            )}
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
  segmentedButtons: {
    marginTop: 8,
  },
  chartCard: {
    backgroundColor: '#1a1a1a',
    borderColor: '#333',
    borderWidth: 1,
    marginBottom: 16,
  },
  chartTitle: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  noDataText: {
    color: '#cccccc',
    textAlign: 'center',
    fontSize: 16,
    marginVertical: 20,
  },
  insightContainer: {
    marginTop: 8,
  },
  insightText: {
    color: '#ffffff',
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default AnalysisScreen;


