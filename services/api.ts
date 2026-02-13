/**
 * Service API pour la récupération des données lycées.
 * Utilise axios pour simuler/effectuer les appels.
 * En local : fallback sur le fichier JSON bundlé si l'URL n'est pas disponible.
 */
import axios from 'axios';
import type { Lycee } from '@/types/lycee';

// Données locales en fallback (fichier JSON bundlé)
// eslint-disable-next-line @typescript-eslint/no-require-imports
const localData: Lycee[] = require('@/assets/data/lycees-donnees-generales-v1.json');

const DATA_URL = '/lycees-donnees-generales-v1.json';

/**
 * Récupère la liste des lycées.
 * Tente d'abord un appel axios vers l'URL configurée, sinon retourne les données locales.
 */
export async function getLycees(): Promise<{ data: Lycee[] }> {
  try {
    const response = await axios.get<Lycee[]>(DATA_URL, { timeout: 3000 });
    return { data: response.data };
  } catch {
    // Fallback : données locales (fichier JSON dans le bundle)
    return { data: localData };
  }
}
