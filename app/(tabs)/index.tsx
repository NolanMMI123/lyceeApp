/**
 * Écran d'accueil (Home) - Lycée App
 * Affiche un menu de navigation vers les différentes sections.
 */
import { Text, View } from '@/components/Themed';
import { Link, Stack } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Accueil' }} />
      <View style={styles.container}>
        <Text style={styles.title}>Lycée App</Text>
        <Text style={styles.subtitle}>Open Data - Lycées Île-de-France</Text>
        <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />

        <View style={styles.links}>
          <Link href="/liste-creteil" asChild>
            <Pressable style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}>
              <Text style={styles.linkText}>Liste Créteil</Text>
            </Pressable>
          </Link>
          <Link href="/lycees-prives" asChild>
            <Pressable style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}>
              <Text style={styles.linkText}>Lycées privés</Text>
            </Pressable>
          </Link>
          <Link href="/statistiques-types" asChild>
            <Pressable style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}>
              <Text style={styles.linkText}>Statistiques par type</Text>
            </Pressable>
          </Link>
          <Link href="/contacts-versailles" asChild>
            <Pressable style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}>
              <Text style={styles.linkText}>Contacts Versailles</Text>
            </Pressable>
          </Link>
          <Link href="/stats-academies" asChild>
            <Pressable style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}>
              <Text style={styles.linkText}>Stats académies</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 16,
  },
  separator: {
    marginVertical: 24,
    height: 1,
    width: '80%',
  },
  links: {
    gap: 16,
    alignItems: 'center',
  },
  link: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    minWidth: 260,
    alignItems: 'center',
  },
  linkPressed: {
    opacity: 0.7,
  },
  linkText: {
    fontSize: 16,
    color: '#2f95dc',
    fontWeight: '500',
  },
});
