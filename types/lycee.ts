/**
 * Type représentant un lycée (données Open Data région parisienne)
 */
export interface Lycee {
  code_uai: string;
  num_siret: number;
  code_academie: string;
  academie: string;
  dep: string;
  sigle_uai: string;
  nature_uai: string;
  patronyme: string;
  nom_etablissement: string;
  statut: string;
  contrat_etablissement: string | null;
  adresse_postale: string;
  code_postal: string;
  code_insee: string;
  libelle: string;
  telephone: string | null;
  fax: string | null;
  site_web: string | null;
  mail: string | null;
  ministere_tutelle: string;
  internat: boolean | null;
  annee_construction: string | null;
  date_maj: string;
  position: {
    lon: number;
    lat: number;
  };
}
