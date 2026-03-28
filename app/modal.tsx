import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      
      <ThemedView style={styles.card}>
        <ThemedText type="title" style={styles.title}>
          🎉 Modal Aberto
        </ThemedText>

        <ThemedText style={styles.subtitle}>
          Aqui você pode mostrar informações rápidas ou ações importantes.
        </ThemedText>

        <Link href="/" dismissTo asChild>
          <Pressable style={styles.button}>
            <ThemedText style={styles.buttonText}>
              ⬅️ Voltar para Home
            </ThemedText>
          </Pressable>
        </Link>
      </ThemedView>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F0F1A',
  },

  card: {
    width: '100%',
    maxWidth: 350,
    padding: 25,
    borderRadius: 20,
    backgroundColor: '#1E1E2E',
    alignItems: 'center',

    // sombra (Android + iOS)
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  title: {
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.8,
  },

  button: {
    backgroundColor: '#6C63FF',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});