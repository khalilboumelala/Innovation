# Structure du Projet - Planification Intelligente des Pompiers

## Organisation des fichiers

```
Interface/
├── public/                    # Fichiers statiques
├── src/
│   ├── components/           # Composants réutilisables
│   │   ├── common/          # Composants communs
│   │   │   ├── StatCard.jsx         # Carte de statistique
│   │   │   ├── LineChart.jsx        # Graphique linéaire
│   │   │   ├── BarChart.jsx         # Graphique en barres
│   │   │   ├── PieChart.jsx         # Graphique circulaire
│   │   │   ├── DataTable.jsx        # Tableau de données
│   │   │   ├── InputField.jsx       # Champ de saisie
│   │   │   ├── SelectField.jsx      # Liste déroulante
│   │   │   └── Alert.jsx            # Composant d'alerte
│   │   └── layout/          # Composants de mise en page
│   │       └── Navigation.jsx      # Barre de navigation
│   ├── pages/               # Pages principales (modules)
│   │   ├── Dashboard.jsx           # Module Dashboard
│   │   ├── Prediction.jsx          # Module Prédiction
│   │   ├── PlanningStandard.jsx    # Module Planning Standard
│   │   └── PlanningDynamique.jsx   # Module Planning Dynamique
│   ├── data/                # Données mock
│   │   └── mockData.js             # Données de test
│   ├── utils/               # Utilitaires
│   │   └── dateUtils.js            # Fonctions de manipulation de dates
│   ├── App.jsx              # Composant principal
│   ├── main.jsx             # Point d'entrée
│   └── index.css            # Styles globaux (TailwindCSS)
├── index.html               # Fichier HTML principal
├── package.json             # Dépendances et scripts
├── vite.config.js          # Configuration Vite
├── tailwind.config.js      # Configuration TailwindCSS
├── postcss.config.js       # Configuration PostCSS
└── README.md               # Documentation principale
```

## Architecture des modules

### 1. Dashboard
- **Fichier**: `src/pages/Dashboard.jsx`
- **Fonctionnalités**:
  - Vue d'ensemble avec statistiques clés
  - Graphiques d'évolution mensuelle
  - Répartition des effectifs
  - Historique des urgences
  - Alertes à venir
  - Navigation rapide vers les autres modules

### 2. Prédiction
- **Fichier**: `src/pages/Prediction.jsx`
- **Fonctionnalités**:
  - Formulaire de saisie des données historiques
  - Paramètres métier configurables
  - Composant IA pour les prédictions
  - Affichage des résultats et recommandations
  - Gestion des droits utilisateur (planificateur/admin/viewer)

### 3. Planning Standard
- **Fichier**: `src/pages/PlanningStandard.jsx`
- **Fonctionnalités**:
  - Génération automatique du planning
  - Affichage par tableau et calendrier
  - Export et impression
  - Gestion des équipes et effectifs

### 4. Planning Dynamique
- **Fichier**: `src/pages/PlanningDynamique.jsx`
- **Fonctionnalités**:
  - Suivi en temps réel des ajustements
  - Calendrier interactif avec indicateurs visuels
  - Système d'alertes automatisé
  - Notifications en temps réel
  - Synchronisation web/mobile

## Composants réutilisables

### Composants de visualisation
- `StatCard`: Affiche une statistique avec icône et couleur
- `LineChart`: Graphique linéaire pour les évolutions temporelles
- `BarChart`: Graphique en barres pour les comparaisons
- `PieChart`: Graphique circulaire pour les répartitions
- `DataTable`: Tableau de données avec en-têtes personnalisables

### Composants de formulaire
- `InputField`: Champ de saisie avec label et validation
- `SelectField`: Liste déroulante avec options
- `Alert`: Composant d'alerte avec différents types

## Gestion d'état

L'application utilise React Hooks (`useState`, `useEffect`) pour la gestion d'état locale :
- Chaque module gère son propre état
- Les données mock sont chargées au montage des composants
- Simulation de mises à jour en temps réel avec `useEffect` et `setInterval`

## Styles

- **Framework**: TailwindCSS
- **Configuration**: `tailwind.config.js` avec thème personnalisé (couleurs primaires)
- **Classes utilitaires**: Définies dans `src/index.css` (btn-primary, card, input-field, etc.)

## Données

- **Mock Data**: `src/data/mockData.js`
  - Statistiques annuelles
  - Interventions mensuelles
  - Répartition des effectifs
  - Historique des urgences
  - Données historiques pour prédiction
  - Planning standard
  - Ajustements dynamiques

## Évolutivité

L'architecture est conçue pour faciliter l'ajout de nouvelles fonctionnalités :
- Structure modulaire claire
- Composants réutilisables
- Séparation des données et de la logique
- Utilitaires centralisés
- Configuration centralisée

### Extensions futures possibles
- Module d'authentification
- API backend pour les données réelles
- Synchronisation mobile avec service de notifications
- Module de reporting avancé
- Export PDF/Excel amélioré
- Intégration avec systèmes externes

