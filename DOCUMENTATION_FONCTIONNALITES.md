# Documentation Complète des Fonctionnalités - Planification Intelligente des Pompiers

## 📋 Table des matières

1. [Dashboard](#1-dashboard)
2. [Prédiction](#2-prédiction)
3. [Planning Standard](#3-planning-standard)
4. [Planning Dynamique](#4-planning-dynamique)

---

## 1. Dashboard 📊

### Vue d'ensemble
Le Dashboard est le point d'entrée principal de l'application. Il offre une vue centralisée de toutes les statistiques et informations clés pour la gestion opérationnelle.

### Fonctionnalités principales

#### 1.1 Statistiques principales (4 cartes)
- **Charge de travail annuelle**
  - Affiche le nombre total d'heures travaillées sur l'année
  - Format : nombre avec séparateurs de milliers
  - Indicateur de tendance : évolution par rapport au mois précédent (↑/↓ avec pourcentage)
  - Couleur : Rouge (thème pompiers)
  - Icône : ⏱️

- **Effectifs disponibles**
  - Nombre de pompiers actuellement disponibles
  - Format : X pompiers
  - Indicateur de tendance : évolution du nombre d'effectifs
  - Couleur : Bleu
  - Icône : 👥

- **Heures effectuées**
  - Total des heures travaillées
  - Format : nombre avec séparateurs de milliers
  - Indicateur de tendance : évolution mensuelle
  - Couleur : Vert
  - Icône : 📈

- **Urgences traitées**
  - Nombre total d'interventions d'urgence
  - Format : nombre d'interventions
  - Indicateur de tendance : évolution
  - Couleur : Orange
  - Icône : 🚨

**Caractéristiques des cartes :**
- Animations au chargement (slide-in avec délais)
- Effet hover avec élévation
- Dégradés de couleur
- Sauvegarde des préférences dans sessionStorage

#### 1.2 Filtres interactifs
- **Filtre par période**
  - Options : 12 derniers mois, 6 derniers mois, 3 derniers mois
  - Sauvegarde automatique de la sélection
  - Application en temps réel sur les graphiques

- **Filtre par type**
  - Options : Tous les types, Urgences uniquement, Interventions uniquement
  - Filtre les données affichées dans les tableaux et graphiques

#### 1.3 Graphiques de visualisation

**a) Évolution mensuelle des interventions (Graphique en aires)**
- Type : LineChart avec zone remplie (Area Chart)
- Données : Interventions par mois sur 12 mois
- Caractéristiques :
  - Dégradé rouge pour la zone
  - Points interactifs avec tooltips détaillés
  - Animation au chargement
  - Responsive (s'adapte à la taille de l'écran)
- Tooltip : Affiche le mois et le nombre exact d'interventions

**b) Interventions vs Urgences (Graphique en barres)**
- Type : BarChart avec deux séries de données
- Données : Comparaison mensuelle entre interventions totales et urgences
- Caractéristiques :
  - Barres avec dégradés (rouge et orange)
  - Coins arrondis en haut
  - Animation au chargement
  - Légende interactive
- Tooltip : Affiche les deux valeurs pour chaque mois

**c) Répartition des effectifs (Donut Chart)**
- Type : Graphique circulaire avec trou central
- Données : Répartition par grade/fonction
  - Chef de groupe
  - Sapeur-pompier
  - Caporal
  - Sergent
- Caractéristiques :
  - Couleurs personnalisées par rôle
  - Texte central avec total
  - Labels avec pourcentages
  - Animation rotative
- Tooltip : Affiche le rôle, la valeur et le pourcentage

**d) Types d'urgences (Pie Chart)**
- Type : Graphique circulaire
- Données : Répartition par type d'urgence
  - Incendie
  - Secours
  - Accident
  - Autres
- Caractéristiques :
  - Labels intégrés avec pourcentages
  - Couleurs distinctes par type
  - Animation au chargement

#### 1.4 Historique des urgences récentes
- **Tableau interactif** avec les colonnes :
  - Date : Date de l'intervention
  - Type : Type d'urgence avec icône métier
    - 🔥 Incendie
    - 🚑 Secours à personne
    - 🚗 Accident de la route
    - ⚠️ Autres
  - Niveau : Badge coloré avec dégradé
    - Critique : Rouge
    - Urgent : Jaune
  - Durée : Temps d'intervention avec icône ⏱️
  - Effectifs : Nombre de pompiers mobilisés avec icône 👥

**Caractéristiques :**
- Design moderne avec cartes colorées
- Effet hover sur les lignes
- Responsive (scroll horizontal sur mobile)

#### 1.5 Alertes à venir
- **Système d'alertes** avec 3 niveaux de priorité :
  - **Haute** : Alerte warning (jaune)
  - **Moyenne** : Alerte info (bleu)
  - **Basse** : Alerte success (vert)
- Affichage : Cartes avec type, date et description
- Design : Dégradé jaune/orange avec bordure

#### 1.6 Navigation rapide
- **3 boutons d'action rapide** :
  - 🔮 Accéder à la Prédiction
  - 📅 Générer un Planning Standard
  - ⚡ Consulter le Planning Dynamique
- Design : Dégradé rouge/orange avec effet glassmorphism
- Effet hover : Scale et ombre

#### 1.7 Mise à jour en temps réel
- Simulation de mise à jour toutes les 30 secondes
- Indicateur de dernière mise à jour dans l'en-tête
- Prêt pour intégration API réelle

### Sauvegarde automatique
- Filtres sauvegardés dans sessionStorage
- Persistance après rafraîchissement (Ctrl+R)

---

## 2. Prédiction 🔮

### Vue d'ensemble
Module d'intelligence artificielle pour prédire les besoins futurs en effectifs et interventions. Utilise les données historiques pour générer des scénarios prédictifs.

### Fonctionnalités principales

#### 2.1 Formulaire de saisie des données

**a) Données historiques (12 derniers mois)**
- Champ : Textarea pour saisir les nombres d'urgences
- Format : Valeurs séparées par des virgules
- Exemple : "5, 7, 8, 12, 9, 15, 18, 14, 11, 8, 6, 4"
- Validation : Vérification du format
- Sauvegarde : Automatique dans sessionStorage

**b) Disponibilités moyennes**
- Champ : Input numérique
- Description : Nombre moyen de pompiers disponibles
- Validation : Nombre positif

**c) Horaires moyens par mois**
- Champ : Input numérique
- Description : Nombre d'heures moyennes travaillées par mois
- Validation : Nombre positif

**d) Heures max/min par agent**
- Deux champs numériques côte à côte
- Heures maximum : Limite supérieure par agent
- Heures minimum : Limite inférieure par agent
- Validation : Min < Max

**e) Paramètres métier**
- Champ : Liste déroulante (Select)
- Options :
  - Standard : Période normale
  - Période de pics : Pics d'activité
  - Période de vacances : Réduction d'effectifs
  - Événements spéciaux : Activités exceptionnelles

**f) Ajustements de dernière minute**
- Champ : Textarea multiligne
- Description : Notes sur les ajustements particuliers
- Usage : Informations contextuelles pour l'IA

#### 2.2 Gestion des droits utilisateur
- **Sélecteur de rôle** dans l'en-tête :
  - **Planificateur** : Peut saisir, valider et modifier
  - **Administrateur** : Accès complet
  - **Visualiseur** : Lecture seule
- Sauvegarde du rôle dans sessionStorage
- Affichage conditionnel des boutons selon le rôle

#### 2.3 Lancement de la prédiction
- **Bouton "🔮 Lancer la prédiction"**
  - Déclenche l'analyse IA (simulée)
  - Animation de chargement pendant 2 secondes
  - Désactivation du bouton pendant le traitement
  - Affichage : "⏳ Analyse en cours..."

#### 2.4 Résultats de la prédiction

**a) Carte principale des résultats**
- **Période analysée** : Mois/année prédite
- **Urgences prédites** : Nombre estimé d'urgences
  - Affichage : Grande carte avec icône 🚨
  - Couleur : Rouge
- **Niveau de confiance** : Pourcentage de fiabilité
  - Affichage : Grande carte avec icône 📊
  - Couleur : Bleu
  - Format : XX%

**b) Scénarios prédictifs**
- **3 scénarios interactifs** :
  - **Optimiste** ✅ : Moins d'urgences, confiance élevée
  - **Réaliste** 📊 : Scénario médian
  - **Pessimiste** ⚠️ : Plus d'urgences, confiance plus faible
- **Sélection interactive** :
  - Clic sur un scénario pour le sélectionner
  - Mise en évidence visuelle (bordure rouge, fond)
  - Donut chart mis à jour selon le scénario
- **Donut Chart des scénarios** :
  - Visualisation des 3 scénarios
  - Texte central : Moyenne des urgences prédites
  - Couleurs : Vert (optimiste), Orange (réaliste), Rouge (pessimiste)

**c) Recommandations automatiques**
- Liste de recommandations générées par l'IA
- Format : Cartes avec icône ✓
- Exemples :
  - "Augmenter les effectifs de 15% pour la période prévue"
  - "Prévoir des équipes de renfort pour les week-ends"
  - "Planifier des formations supplémentaires"

#### 2.5 Actions sur les prédictions

**a) Validation**
- Bouton : "✅ Valider et envoyer au planning"
- Action : Envoie les prédictions au module Planning Standard
- Disponibilité : Uniquement pour planificateur et admin
- Confirmation : Alert de confirmation

**b) Modification**
- Bouton : "Modifier"
- Action : Réinitialise les prédictions pour permettre une nouvelle saisie
- Disponibilité : Uniquement pour planificateur et admin

#### 2.6 Visualisations graphiques avancées

**a) Tendances historiques vs Prédites (BarChart)**
- Type : Graphique en barres comparatif
- Données :
  - Barres rouges : Données historiques
  - Barres orange : Données prédites
- Caractéristiques :
  - Dégradés sur les barres
  - Animation au chargement
  - Tooltips détaillés
- Usage : Comparer les tendances passées et futures

**b) Heatmap des urgences**
- Type : Carte de chaleur (Heatmap)
- Axes :
  - X : Heures de la journée (0h à 23h)
  - Y : Jours de la semaine (Lun à Dim)
- Données : Intensité des urgences par jour/heure
- Caractéristiques :
  - Couleurs : Dégradé du clair au foncé (rouge)
  - Tooltip au survol : Jour, heure, valeur
  - Animation : Scale au survol
  - Légende : Échelle de faible à élevé
- Usage : Identifier les pics d'activité

**c) Évolution et projection (LineChart avec zone)**
- Type : Graphique linéaire avec zone remplie
- Données : Historique complet + projections
- Caractéristiques :
  - Dégradé rouge pour la zone
  - Ligne épaisse avec points interactifs
  - Animation fluide
- Usage : Visualiser la tendance temporelle complète

#### 2.7 Sauvegarde automatique
- **Toutes les données sont sauvegardées automatiquement** :
  - Formulaire de saisie
  - Résultats de prédiction
  - Rôle utilisateur
  - Scénario sélectionné
- **Persistance** : Données conservées après Ctrl+R
- **Indicateur visuel** : Message bleu en haut de page

---

## 3. Planning Standard 📅

### Vue d'ensemble
Module de génération automatique des plannings hebdomadaires. Utilise les données du module Prédiction pour créer des affectations optimales.

### Fonctionnalités principales

#### 3.1 Statistiques rapides (4 cartes)
- **Pompiers disponibles** : X/Y pompiers
- **Équipes formées** : Nombre d'équipes
- **Jours planifiés** : Nombre de jours dans le planning
- **Total affectations** : Nombre total de pompiers affectés

#### 3.2 Génération automatique du planning

**a) Bouton "Start - Générer le planning"**
- Action : Déclenche l'algorithme de génération
- Processus :
  - Animation de chargement (2 secondes)
  - Simulation de l'algorithme
  - Génération des équipes automatiquement
- États :
  - Avant génération : "🚀 Start - Générer le planning"
  - Pendant : "⏳ Génération en cours..."
  - Après : "✅ Planning généré" (désactivé)

**b) Informations contextuelles**
- Message explicatif sur l'utilisation des données de prédiction
- Design : Dégradé rouge/orange avec glassmorphism

#### 3.3 Actions sur le planning généré

**a) Export**
- Bouton : "📥 Exporter"
- Format : Fichier JSON
- Nom : `planning-YYYY-MM-DD.json`
- Action : Téléchargement automatique

**b) Impression**
- Bouton : "🖨️ Imprimer"
- Action : Ouvre la boîte de dialogue d'impression du navigateur
- Formatage : Optimisé pour l'impression

#### 3.4 Sélection de période
- **Sélecteur de semaine** :
  - Type : Input de type "week"
  - Format : Année-semaine (ex: 2024-W05)
  - Sauvegarde : Automatique dans sessionStorage
  - Usage : Filtrer le planning par semaine

#### 3.5 Modes de visualisation (3 vues)

**a) Vue Calendrier 📅**
- **Composant** : CalendarView personnalisé
- **Caractéristiques** :
  - Calendrier mensuel complet
  - Navigation mois précédent/suivant
  - Indicateurs visuels par jour :
    - Points colorés pour chaque équipe
    - Nombre de pompiers affectés
    - Jour sélectionné : Bordure rouge avec ring
    - Jour actuel : Bordure rouge
  - Clic sur un jour : Affiche les détails
- **Légende** :
  - 🔴 Équipe 1 (rouge)
  - 🔵 Équipe 2 (bleu)
  - 🟢 Équipe 3 (vert)

**b) Vue Tableau 📋**
- **Composant** : DataTable personnalisé
- **Colonnes** :
  - Jour : Nom du jour avec icône 📅
  - Date : Date formatée
  - Équipe 1 : Liste des pompiers avec cartes rouges
  - Équipe 2 : Liste des pompiers avec cartes bleues
  - Équipe 3 : Liste des pompiers avec cartes vertes
- **Caractéristiques** :
  - Cartes colorées par équipe
  - Points de couleur pour identification
  - Design moderne et lisible

**c) Vue Gantt 📊**
- **Composant** : GanttChart personnalisé
- **Caractéristiques** :
  - Diagramme de Gantt horizontal
  - Barres colorées par équipe
  - Timeline avec dates
  - Tooltip au survol : Détails de la tâche
  - Animation : Barres qui s'étendent
- **Usage** : Visualisation temporelle des affectations

#### 3.6 Détails du jour sélectionné
- **Affichage conditionnel** : Si un jour est sélectionné dans le calendrier
- **Contenu** :
  - Date du jour
  - Détails par équipe :
    - Nom de l'équipe
    - Nombre de pompiers
    - Liste complète des pompiers avec points colorés
- **Design** : Cartes colorées par équipe

#### 3.7 Graphiques de répartition

**a) Répartition par équipe (Donut Chart)**
- Type : Graphique circulaire avec trou
- Données : Nombre de pompiers par équipe
- Caractéristiques :
  - Couleurs : Rouge, Bleu, Vert
  - Texte central : Total des effectifs
  - Animation rotative
- Usage : Visualiser la distribution des effectifs

#### 3.8 Sauvegarde automatique
- **Données sauvegardées** :
  - Planning généré
  - État de génération (généré ou non)
  - Semaine sélectionnée
  - Mode de visualisation
- **Persistance** : Toutes les données après Ctrl+R

---

## 4. Planning Dynamique ⚡

### Vue d'ensemble
Module de suivi en temps réel des ajustements et modifications du planning. Gère les urgences, changements et renforts de dernière minute.

### Fonctionnalités principales

#### 4.1 Statistiques en temps réel (4 cartes)
- **Ajustements totaux** : Nombre total de modifications
- **Urgences critiques** : Nombre d'alertes critiques
- **Modifications urgentes** : Nombre d'ajustements urgents
- **Renforts demandés** : Nombre de demandes de renfort

#### 4.2 Mode temps réel
- **Toggle** : Activer/désactiver le mode temps réel
- **Indicateur visuel** :
  - Actif : Point vert pulsant
  - Inactif : Point gris
- **Fonctionnement** :
  - Génération automatique d'ajustements toutes les 30 secondes (démo)
  - Simulation d'événements en temps réel
  - Sauvegarde automatique des ajustements
- **Sauvegarde** : État sauvegardé dans sessionStorage

#### 4.3 Notifications en temps réel
- **Système de notifications** :
  - Affichage automatique des nouveaux ajustements
  - Maximum 5 notifications affichées
  - Types :
    - Error (rouge) : Pour les urgences critiques
    - Warning (jaune) : Pour les urgences normales
- **Actions** :
  - Fermeture manuelle (bouton ✕)
  - Auto-dismiss après un délai
- **Design** : Cartes avec dégradé jaune/orange

#### 4.4 Système d'alertes automatisé

**a) Alertes stratégiques 🚨**
- Type : Alertes importantes pour planification long terme
- Compteur : Nombre d'alertes critiques
- Design : Carte rouge avec glassmorphism

**b) Rappels généraux 📢**
- Type : Informations et rappels pour tous les équipages
- Compteur : Nombre d'alertes urgentes
- Design : Carte jaune avec glassmorphism

**c) Dernière minute ⚡**
- Type : Modifications urgentes du planning en cours
- Compteur : Nombre d'alertes normales
- Design : Carte verte avec glassmorphism

**Design global** : Dégradé rouge/jaune/vert avec effet glassmorphism

#### 4.5 Modes de visualisation (3 vues)

**a) Timeline ⏱️**
- **Composant** : Timeline interactive personnalisée
- **Caractéristiques** :
  - Ligne verticale avec dégradé (rouge → jaune → vert)
  - Points colorés par type d'événement :
    - 🚨 Urgence (rouge)
    - 🔄 Changement (jaune)
    - 👥 Renfort (bleu)
  - Cartes d'événements :
    - Titre avec icône
    - Date et heure
    - Description
    - Niveau de priorité (badge coloré)
    - Action effectuée
  - Interactions :
    - Clic sur un événement : Affiche les détails
    - Hover : Mise en évidence
    - Animation : Scale et ring au clic
- **Détails de l'événement sélectionné** :
  - Carte bleue avec description complète
  - Action détaillée

**b) Calendrier 📅**
- **Composant** : CalendarView avec indicateurs
- **Caractéristiques** :
  - Calendrier mensuel
  - Indicateurs visuels :
    - Bordure colorée selon le niveau d'ajustement
    - Points colorés pour les équipes
    - Nombre d'ajustements par jour
  - Clic sur un jour : Affiche les détails
- **Couleurs des bordures** :
  - Rouge : Ajustements critiques
  - Jaune : Ajustements urgents
  - Gris : Pas d'ajustements

**c) Graphiques 📊**
- **Deux graphiques côte à côte** :

  **1. Répartition par type (Donut Chart)**
  - Données : Nombre d'ajustements par type
  - Types : Urgence, Changement, Renfort
  - Couleurs : Rouge, Orange, Bleu
  - Texte central : Total des ajustements

  **2. Évolution des ajustements (LineChart avec zone)**
  - Données : Tendance temporelle des ajustements
  - Type : Graphique linéaire avec zone remplie
  - Couleur : Rouge
  - Animation : Fluide
  - Usage : Visualiser l'évolution dans le temps

#### 4.6 Historique des ajustements dynamiques
- **Tableau complet** avec colonnes :
  - **Date/Heure** : Date formatée + heure avec icône
  - **Type** : Type d'ajustement avec icône
    - 🚨 Urgence
    - 🔄 Changement
    - 👥 Renfort
  - **Description** : Détails de l'ajustement
  - **Niveau** : Badge avec dégradé
    - Critique : Rouge
    - Urgent : Jaune
    - Normal : Vert
  - **Action** : Action effectuée avec icône ⚡
- **Caractéristiques** :
  - Design moderne avec cartes
  - Effet hover
  - Responsive

#### 4.7 Synchronisation web/mobile
- **Indicateur de synchronisation** :
  - Statut : Synchronisé (point vert pulsant)
  - Dernière synchronisation : Horodatage
- **Message explicatif** :
  - Synchronisation en temps réel entre web et mobile
  - Design : Dégradé bleu/cyan avec glassmorphism
- **Fonctionnalité** : Prête pour intégration avec API mobile

#### 4.8 Sauvegarde automatique
- **Données sauvegardées** :
  - Planning en temps réel
  - Tous les ajustements
  - État du mode temps réel
  - Mode de visualisation
- **Persistance** : Toutes les données après Ctrl+R

---

## 🔧 Fonctionnalités transversales

### Sauvegarde automatique (sessionStorage)
- **Tous les modules** utilisent sessionStorage
- **Données persistantes** :
  - Formulaires remplis
  - Résultats de calculs
  - Préférences utilisateur
  - Filtres sélectionnés
  - États de génération
- **Durée** : Pendant toute la session du navigateur
- **Effacement** : À la fermeture de l'onglet/navigateur

### Design et animations
- **Animations** :
  - Fade-in : Apparition en fondu
  - Slide-in : Glissement depuis la gauche
  - Pulse-glow : Pulsation pour les alertes
- **Couleurs** : Palette rouge/orange/bleu (thème pompiers)
- **Dégradés** : Utilisés partout pour un effet moderne
- **Glassmorphism** : Effets de transparence et blur
- **Responsive** : Adapté mobile, tablette, desktop

### Tooltips interactifs
- **Tous les graphiques** ont des tooltips détaillés
- **Informations affichées** :
  - Labels précis
  - Valeurs exactes
  - Pourcentages
  - Dates et heures
- **Design** : Cartes blanches avec ombre

### Icônes métiers
- Utilisation d'icônes emoji adaptées au métier :
  - 🚒 Pompiers
  - 🔥 Incendie
  - 🚑 Secours
  - 🚨 Urgence
  - ⚡ Temps réel
  - 📊 Graphiques
  - 📅 Planning
  - 👥 Effectifs

---

## 📱 Responsive Design

Tous les modules sont entièrement responsives :
- **Mobile** : Colonnes empilées, graphiques adaptés
- **Tablette** : Grilles 2 colonnes
- **Desktop** : Grilles 3-4 colonnes, visualisations complètes

---

## 🔄 Intégrations futures possibles

- **API Backend** : Remplacement des données mock
- **Authentification** : Système de connexion
- **Notifications Push** : Pour les alertes critiques
- **Export PDF/Excel** : Amélioration des exports
- **Application mobile** : Synchronisation native
- **IA réelle** : Intégration d'un service d'IA pour les prédictions

---

*Documentation générée le : 2024*
*Version de l'application : 1.0.0*

