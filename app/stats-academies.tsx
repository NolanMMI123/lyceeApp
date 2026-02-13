/**
 * Nombre de lycées par académie : Paris, Créteil, Versailles.
 */
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { getLycees } from '@/services/api';
import type { Lycee } from '@/types/lycee';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

const ACADEMIES = ['Paris', 'Créteil', 'Versailles'] as const;
type StatsAcademie = { academie: string; count: number }[];

export default function StatsAcademiesScreen() {
  const [stats, setStats] = useState<StatsAcademie>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const colorScheme = useColorScheme() ?? 'light';
  const accent = Colors[colorScheme].tint;
  const borderColor = Colors[colorScheme].border;

  useEffect(() => {
    let cancelled = false;
    getLycees()
      .then(({ data }) => {
        if (!cancelled) {
          const countByAcademie: Record<string, number> = { Paris: 0, Créteil: 0, Versailles: 0 };
          data.forEach((l: Lycee) => {
            if (ACADEMIES.includes(l.academie as (typeof ACADEMIES)[number])) countByAcademie[l.academie]++;
          });
          setStats(ACADEMIES.map((academie) => ({ academie, count: countByAcademie[academie] })));
        }
      })
      .catch(() => { if (!cancelled) setError('Erreur lors du chargement.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: 'Stats académies' }} />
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
        <Stack.Screen options={{ title: 'Stats académies' }} />
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </>
    );
  }
  return (
    <>
      <Stack.Screen options={{ title: 'Stats académies' }} />
      <View style={styles.container}>
        {stats.map(({ academie, count }) => (
          <View key={academie} style={[styles.row, { borderBottomColor: borderColor }]}>
            <Text style={styles.label}>{academie}</Text>
            <Text style={[styles.count, { color: accent }]}>{count}</Text>
          </View>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 24 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  label: { fontSize: 15, fontWeight: '400' },
  count: { fontSize: 15, fontWeight: '500' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  loadingText: { marginTop: 12, fontSize: 13, opacity: 0.5 },
  errorText: { fontSize: 13, opacity: 0.7 },
});
