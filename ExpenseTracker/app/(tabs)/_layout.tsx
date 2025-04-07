import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

interface TabIconProps {
  color: string;
}

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }: TabIconProps) => (
            <FontAwesome name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="expenses"
        options={{
          title: 'Expenses',
          tabBarIcon: ({ color }: TabIconProps) => (
            <FontAwesome name="money" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="budgets"
        options={{
          title: 'Budgets',
          tabBarIcon: ({ color }: TabIconProps) => (
            <FontAwesome name="pie-chart" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
