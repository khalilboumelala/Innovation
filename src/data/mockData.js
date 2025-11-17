// Données mock pour le développement

export const statistiquesAnnuelle = {
  chargeTravail: 12450,
  effectifsDisponibles: 45,
  heuresEffectuees: 8760,
  urgencesTraitees: 342,
}

export const interventionsMensuelles = [
  { mois: 'Jan', interventions: 28, urgences: 5 },
  { mois: 'Fév', interventions: 32, urgences: 7 },
  { mois: 'Mar', interventions: 35, urgences: 8 },
  { mois: 'Avr', interventions: 42, urgences: 12 },
  { mois: 'Mai', interventions: 38, urgences: 9 },
  { mois: 'Jun', interventions: 45, urgences: 15 },
  { mois: 'Jul', interventions: 52, urgences: 18 },
  { mois: 'Aoû', interventions: 48, urgences: 14 },
  { mois: 'Sep', interventions: 40, urgences: 11 },
  { mois: 'Oct', interventions: 36, urgences: 8 },
  { mois: 'Nov', interventions: 30, urgences: 6 },
  { mois: 'Déc', interventions: 26, urgences: 4 },
]

export const repartitionEffectifs = [
  { role: 'Chef de groupe', nombre: 5, couleur: '#ef4444' },
  { role: 'Sapeur-pompier', nombre: 25, couleur: '#f87171' },
  { role: 'Caporal', nombre: 10, couleur: '#fca5a5' },
  { role: 'Sergent', nombre: 5, couleur: '#fee2e2' },
]

export const historiqueUrgences = [
  {
    id: 1,
    date: '2024-01-15',
    type: 'Incendie',
    niveau: 'Critique',
    duree: '2h 30min',
    effectifs: 8,
  },
  {
    id: 2,
    date: '2024-01-18',
    type: 'Secours à personne',
    niveau: 'Urgent',
    duree: '1h 15min',
    effectifs: 4,
  },
  {
    id: 3,
    date: '2024-01-22',
    type: 'Accident de la route',
    niveau: 'Critique',
    duree: '3h 00min',
    effectifs: 10,
  },
  {
    id: 4,
    date: '2024-01-25',
    type: 'Risque chimique',
    niveau: 'Urgent',
    duree: '4h 45min',
    effectifs: 12,
  },
]

export const alertesAVenir = [
  {
    id: 1,
    date: '2024-02-05',
    type: 'Exercice de sécurité',
    priorite: 'Moyenne',
    description: 'Exercice d\'évacuation prévu',
  },
  {
    id: 2,
    date: '2024-02-10',
    type: 'Formation',
    priorite: 'Basse',
    description: 'Formation aux nouveaux équipements',
  },
  {
    id: 3,
    date: '2024-02-15',
    type: 'Maintenance',
    priorite: 'Haute',
    description: 'Maintenance des véhicules',
  },
]

export const donneesHistoriques = {
  nombreUrgences: [5, 7, 8, 12, 9, 15, 18, 14, 11, 8, 6, 4],
  disponibilites: [42, 40, 38, 35, 37, 33, 30, 32, 35, 38, 40, 42],
  horaires: [720, 680, 650, 600, 620, 580, 550, 570, 600, 640, 680, 720],
}

export const pompiers = [
  { id: 1, nom: 'Martin', prenom: 'Jean', role: 'Chef de groupe', disponibilite: true },
  { id: 2, nom: 'Dubois', prenom: 'Pierre', role: 'Sapeur-pompier', disponibilite: true },
  { id: 3, nom: 'Bernard', prenom: 'Marie', role: 'Caporal', disponibilite: false },
  { id: 4, nom: 'Thomas', prenom: 'Paul', role: 'Sapeur-pompier', disponibilite: true },
  { id: 5, nom: 'Robert', prenom: 'Sophie', role: 'Sergent', disponibilite: true },
  { id: 6, nom: 'Petit', prenom: 'Luc', role: 'Sapeur-pompier', disponibilite: true },
  { id: 7, nom: 'Durand', prenom: 'Emma', role: 'Caporal', disponibilite: true },
  { id: 8, nom: 'Leroy', prenom: 'Antoine', role: 'Sapeur-pompier', disponibilite: false },
]

export const planningStandard = [
  {
    jour: 'Lundi',
    date: '2024-02-05',
    equipe1: ['Martin Jean', 'Dubois Pierre', 'Thomas Paul'],
    equipe2: ['Robert Sophie', 'Petit Luc', 'Durand Emma'],
    equipe3: ['Bernard Marie', 'Leroy Antoine'],
  },
  {
    jour: 'Mardi',
    date: '2024-02-06',
    equipe1: ['Robert Sophie', 'Petit Luc', 'Durand Emma'],
    equipe2: ['Martin Jean', 'Dubois Pierre', 'Thomas Paul'],
    equipe3: ['Bernard Marie', 'Leroy Antoine'],
  },
  {
    jour: 'Mercredi',
    date: '2024-02-07',
    equipe1: ['Martin Jean', 'Bernard Marie', 'Petit Luc'],
    equipe2: ['Dubois Pierre', 'Robert Sophie', 'Durand Emma'],
    equipe3: ['Thomas Paul', 'Leroy Antoine'],
  },
]

export const ajustementsDynamiques = [
  {
    id: 1,
    date: '2024-02-05',
    heure: '14:30',
    type: 'Urgence',
    description: 'Incendie signalé - Renfort nécessaire',
    niveau: 'Critique',
    action: 'Ajout de 3 pompiers à l\'équipe 1',
  },
  {
    id: 2,
    date: '2024-02-05',
    heure: '16:45',
    type: 'Changement',
    description: 'Pompier indisponible - Remplacement',
    niveau: 'Normal',
    action: 'Remplacement de Martin Jean par Bernard Marie',
  },
]

