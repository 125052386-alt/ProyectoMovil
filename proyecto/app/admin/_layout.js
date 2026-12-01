import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

const iconos = {
  dashboard: 'speedometer-outline',
  categorias: 'grid-outline',
  servicios: 'briefcase-outline',
  usuarios: 'people-outline',
  calificaciones: 'star-outline',
  reportes: 'bar-chart-outline',
  roles: 'person-circle-outline',
};

function iconoTab(nombre) {
  return ({ color, size }) => (
    <Ionicons name={iconos[nombre]} size={size} color={color} />
  );
}

export default function AdminTabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#6366F1' }}>
      <Tabs.Screen
        name="index"
        options={{ href: null }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Panel de Administración',
          tabBarLabel: 'Panel',
          tabBarIcon: iconoTab('dashboard'),
        }}
      />
      <Tabs.Screen
        name="categorias"
        options={{
          title: 'Administrar Categorías',
          tabBarLabel: 'Categorías',
          tabBarIcon: iconoTab('categorias'),
        }}
      />
      <Tabs.Screen
        name="servicios"
        options={{
          title: 'Administrar Servicios',
          tabBarLabel: 'Servicios',
          tabBarIcon: iconoTab('servicios'),
        }}
      />
      <Tabs.Screen
        name="usuarios"
        options={{
          title: 'Administrar Usuarios',
          tabBarLabel: 'Usuarios',
          tabBarIcon: iconoTab('usuarios'),
        }}
      />
      <Tabs.Screen
        name="calificaciones"
        options={{
          title: 'Administrar Calificaciones',
          tabBarLabel: 'Calificaciones',
          tabBarIcon: iconoTab('calificaciones'),
        }}
      />
      <Tabs.Screen
        name="reportes"
        options={{
          title: 'Reportes',
          tabBarIcon: iconoTab('reportes'),
        }}
      />
      <Tabs.Screen
        name="roles"
        options={{
          title: 'Administrar Usuarios y Roles',
          tabBarLabel: 'Roles',
          tabBarIcon: iconoTab('roles'),
        }}
      />
    </Tabs>
  );
}
