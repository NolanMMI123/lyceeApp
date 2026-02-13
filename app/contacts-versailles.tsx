/**
 * Adresses mail des lycées de l'académie de Versailles.
 */
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { getLycees } from '@/services/api';
import type { Lycee } from '@/types/lycee';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

type ContactItem = { code_uai: string; nom_etablissement: string; mail: string };

export default function ContactsVersaillesScreen() {
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const colorScheme = useColorScheme() ?? 'light';
  const { border: borderColor, tint: accent } = Colors[colorScheme];

  useEffect(() => {
    let cancelled = false;
    getLycees()
      .then(({ data }) => {
        if (!cancelled) {
          setContacts(
            data
              .filter((l) => l.academie === 'Versailles' && l.mail)
              .map((l) => ({ code_uai: l.code_uai, nom_etablissement: l.nom_etablissement, mail: l.mail! }))
          );
        }
      })
      .catch(() => { if (!cancelled) setError('Erreur lors du chargement.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const renderItem = ({ item }: { item: ContactItem }) => (
    <View style={[styles.item, { borderBottomColor: borderColor }]}>
      <Text style={styles.itemTitle}>{item.nom_etablissement}</Text>
      <Text style={[styles.itemMail, { color: accent }]}>{item.mail}</Text>
    </View>
  );

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: 'Contacts Versailles' }} />
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Chargement…</Text>
        </View>
      </>
    );
  }
  if (error) {
    return (
      <>
        <Stack.Screen options={{ title: 'Contacts Versailles' }} />
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </>
    );
  }
  return (
    <>
      <Stack.Screen options={{ title: `Contacts Versailles (${contacts.length})` }} />
      <FlatList
        data={contacts}
        renderItem={renderItem}
        keyExtractor={(item) => item.code_uai}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Aucun contact trouvé.</Text>}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 24, paddingVertical: 16, paddingBottom: 32 },
  item: { paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth },
  itemTitle: { fontSize: 15, fontWeight: '400', marginBottom: 4 },
  itemMail: { fontSize: 13 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { marginTop: 12, fontSize: 13, opacity: 0.5 },
  errorText: { fontSize: 13, opacity: 0.7 },
  empty: { textAlign: 'center', marginTop: 32, fontSize: 13, opacity: 0.5 },
});
