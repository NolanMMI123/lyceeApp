/**
 * Liste des lycées de l'académie de Créteil.
 */
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { getLycees } from '@/services/api';
import type { Lycee } from '@/types/lycee';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function ListeCreteilScreen() {
  const [lycees, setLycees] = useState<Lycee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const colorScheme = useColorScheme() ?? 'light';
  const borderColor = Colors[colorScheme].border;

  useEffect(() => {
    let cancelled = false;
    getLycees()
      .then(({ data }) => {
        if (!cancelled) {
          setLycees(data.filter((l) => l.academie === 'Créteil'));
        }
      })
      .catch(() => {
        if (!cancelled) setError('Erreur lors du chargement.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const renderItem = ({ item }: { item: Lycee }) => (
    <View style={[styles.item, { borderBottomColor: borderColor }]}>
      <Text style={styles.itemTitle}>{item.nom_etablissement}</Text>
      <Text style={styles.itemSub}>{item.sigle_uai} • {item.statut}</Text>
      {item.adresse_postale ? (
        <Text style={styles.itemAddress}>{item.adresse_postale}, {item.code_postal}</Text>
      ) : null}
    </View>
  );

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: 'Liste Créteil' }} />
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
        <Stack.Screen options={{ title: 'Liste Créteil' }} />
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </>
    );
  }
  return (
    <>
      <Stack.Screen options={{ title: `Liste Créteil (${lycees.length})` }} />
      <FlatList
        data={lycees}
        renderItem={renderItem}
        keyExtractor={(item) => item.code_uai}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Aucun lycée trouvé.</Text>}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 24, paddingVertical: 16, paddingBottom: 32 },
  item: { paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth },
  itemTitle: { fontSize: 15, fontWeight: '400', marginBottom: 2 },
  itemSub: { fontSize: 13, opacity: 0.5, marginBottom: 2 },
  itemAddress: { fontSize: 12, opacity: 0.45 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { marginTop: 12, fontSize: 13, opacity: 0.5 },
  errorText: { fontSize: 13, opacity: 0.7 },
  empty: { textAlign: 'center', marginTop: 32, fontSize: 13, opacity: 0.5 },
});
