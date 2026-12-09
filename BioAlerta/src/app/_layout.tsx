
import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#159C8C',
        },
        headerTintColor: '#FFFFFF',
        tabBarActiveTintColor: '#159C8C',
        tabBarInactiveTintColor: '#888888',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          headerTitle: 'BioAlerta',
        }}
      />

      <Tabs.Screen
        name="citas"
        options={{
          title: 'Citas',
          headerTitle: 'Mis citas',
        }}
      />

      <Tabs.Screen
        name="medicamentos"
        options={{
          title: 'Medicamentos',
          headerTitle: 'Mis medicamentos',
        }}
      />
    </Tabs>
  );
}
