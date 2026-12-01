import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function ProfileSelectionScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Selecciona un perfil</Text>
        <Text style={styles.subtitle}>Elige cómo deseas ingresar</Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/perfil')}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
          <Text style={styles.cardTitle}>Usuario</Text>
          <Text style={styles.cardDescription}>
            Accede a tu perfil, habilidades y servicios
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/admin/dashboard')}
          style={({ pressed }) => [
            styles.card,
            styles.adminCard,
            pressed && styles.cardPressed,
          ]}
        >
          <Text style={styles.cardTitle}>Administrador</Text>
          <Text style={styles.cardDescription}>
            Administra usuarios, servicios y reportes
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 15,
    marginBottom: 28,
    marginTop: 8,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#0FAD76',
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
    padding: 20,
  },
  adminCard: {
    borderColor: '#6366F1',
  },
  cardPressed: {
    opacity: 0.75,
  },
  cardTitle: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '700',
  },
  cardDescription: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 6,
  },
});
