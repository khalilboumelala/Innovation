# Planification Intelligente des Pompiers

Application web React moderne pour la gestion et la planification intelligente des effectifs de pompiers.

## 🚀 Fonctionnalités principales

### 📊 Dashboard
- Vue d'ensemble centralisée avec statistiques clés (charge de travail, effectifs, heures, urgences)
- Graphiques interactifs : évolution mensuelle des interventions, répartition des effectifs
- Historique des urgences récentes
- Alertes à venir avec niveaux de priorité
- Navigation rapide vers les autres modules

### 🔮 Prédiction
- Formulaire complet pour la saisie de données historiques
- Paramètres métier configurables (pics, vacances, événements spéciaux)
- Composant IA pour prédire le nombre d'urgences à venir
- Affichage des résultats avec niveau de confiance
- Recommandations automatiques pour la planification
- Gestion des droits utilisateur (planificateur, administrateur, visualiseur)

### 📅 Planning Standard
- Génération automatique du planning par algorithme
- Utilisation des données du module Prédiction
- Affichage par tableau et vue calendrier
- Gestion des équipes et affectations
- Export et impression du planning
- Sélection de période (semaine)

### ⚡ Planning Dynamique
- Suivi en temps réel des ajustements
- Calendrier interactif avec indicateurs visuels de niveau d'urgence
- Système d'alertes automatisé (stratégiques, rappels, dernière minute)
- Notifications en temps réel
- Historique des modifications
- Synchronisation web/mobile simulée

## 🛠️ Technologies utilisées

- **React 18** - Bibliothèque UI
- **Vite** - Build tool et serveur de développement
- **TailwindCSS** - Framework CSS utilitaire
- **Recharts** - Bibliothèque de graphiques
- **date-fns** - Manipulation de dates

## 📦 Installation

```bash
# Installer les dépendances
npm install
```

## 🚀 Développement

```bash
# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 🏗️ Build pour production

```bash
# Créer une build optimisée
npm run build

# Prévisualiser la build
npm run preview
```

## 📁 Structure du projet

Voir [STRUCTURE.md](./STRUCTURE.md) pour une description détaillée de l'organisation du code.

## 📖 Documentation complète

Voir [DOCUMENTATION_FONCTIONNALITES.md](./DOCUMENTATION_FONCTIONNALITES.md) pour une documentation détaillée de **toutes les fonctionnalités** de chaque onglet.

## 🎨 Personnalisation

### Couleurs
Les couleurs peuvent être personnalisées dans `tailwind.config.js` :
- Couleur primaire : rouge (adapté au thème pompiers)
- Classes utilitaires personnalisées dans `src/index.css`

### Données
Les données mock sont dans `src/data/mockData.js`. Pour utiliser des données réelles :
1. Créer un service API dans `src/services/`
2. Remplacer les imports de `mockData` par des appels API
3. Utiliser `useState` et `useEffect` pour charger les données

## 🔧 Fonctionnalités techniques

- **Navigation par onglets** : Chaque module est un composant React indépendant
- **Composants réutilisables** : Graphiques, tableaux, formulaires modulaires
- **Gestion d'état** : React Hooks (useState, useEffect)
- **Responsive design** : Adapté aux différents écrans (mobile, tablette, desktop)
- **Performance** : Optimisation du rendu avec React
- **Modularité** : Architecture extensible pour ajouter de nouveaux modules

## 📝 Notes

- Les données sont actuellement mockées pour la démonstration
- L'IA de prédiction est simulée (remplacer par un vrai service IA)
- La synchronisation mobile est simulée (intégrer avec un service de notifications)
- Les exports sont basiques (améliorer avec des bibliothèques PDF/Excel)

## 🚧 Évolutions futures

- [ ] Module d'authentification et gestion des utilisateurs
- [ ] API backend pour les données réelles
- [ ] Intégration avec un service de notifications push
- [ ] Export PDF/Excel avancé
- [ ] Module de reporting et analytics
- [ ] Intégration avec systèmes externes (calendriers, ERP)
- [ ] Application mobile native ou PWA

