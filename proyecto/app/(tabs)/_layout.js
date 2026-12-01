import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

const iconos = {
  perfil: 'person-outline',
  habilidades: 'construct-outline',
  servicios: 'briefcase-outline',
  solicitudes: 'mail-unread-outline',
  intercambios: 'swap-horizontal-outline',
  solicitar: 'search-outline',
  calificar: 'star-outline',
  historial: 'time-outline',
  favoritos: 'heart-outline',
};

function iconoTab(nombre) {
  return ({ color, size }) => (
    <Ionicons name={iconos[nombre]} size={size} color={color} />
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#0FAD76' }}>
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil de Usuario',
          tabBarLabel: 'Perfil',
          tabBarIcon: iconoTab('perfil'),
        }}
      />
      <Tabs.Screen
        name="habilidades"
        options={{
          title: 'Mis Habilidades',
          tabBarLabel: 'Habilidades',
          tabBarIcon: iconoTab('habilidades'),
        }}
      />
      <Tabs.Screen
        name="servicios"
        options={{
          title: 'Mis Servicios',
          tabBarLabel: 'Servicios',
          tabBarIcon: iconoTab('servicios'),
        }}
      />
      <Tabs.Screen
        name="solicitudes"
        options={{
          title: 'Solicitudes Recibidas',
          tabBarLabel: 'Solicitudes',
          tabBarIcon: iconoTab('solicitudes'),
        }}
      />
      <Tabs.Screen
        name="intercambios"
        options={{
          title: 'Intercambios y Créditos',
          tabBarLabel: 'Créditos',
          tabBarIcon: iconoTab('intercambios'),
        }}
      />
      <Tabs.Screen
        name="solicitar"
        options={{
          title: 'Solicitar Servicios',
          tabBarLabel: 'Solicitar',
          tabBarIcon: iconoTab('solicitar'),
        }}
      />
      <Tabs.Screen
        name="calificar"
        options={{
          title: 'Calificar Servicio',
          tabBarLabel: 'Calificar',
          tabBarIcon: iconoTab('calificar'),
        }}
      />
      <Tabs.Screen
        name="historial"
        options={{
          title: 'Historial de Intercambios',
          tabBarLabel: 'Historial',
          tabBarIcon: iconoTab('historial'),
        }}
      />
      <Tabs.Screen
        name="favoritos"
        options={{ title: 'Favoritos', tabBarIcon: iconoTab('favoritos') }}
      />
    </Tabs>
  );
}