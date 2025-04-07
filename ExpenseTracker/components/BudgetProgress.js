import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ProgressChart } from 'react-native-chart-kit';

const BudgetProgress = () => {
  // Sample data - replace with actual data from your backend
  const data = {
    labels: ["Used", "Remaining"],
    data: [0.6, 0.4],
    colors: ["#FF3B30", "#4CD964"]
  };

  const chartConfig = {
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    strokeWidth: 2,
  };

  return (
    <View style={styles.container}>
      <ProgressChart
        data={data}
        width={300}
        height={200}
        strokeWidth={16}
        radius={32}
        chartConfig={chartConfig}
        hideLegend={false}
      />
      <Text style={styles.text}>$600 of $1000 budget used</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 10,
  },
  text: {
    marginTop: 10,
    fontSize: 16,
  },
});

export default BudgetProgress;
