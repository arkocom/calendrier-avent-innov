# Calendrier de l'Avent Innov'BOULON 2025

## 🎄 Description

Un calendrier de l'avent interactif et ludique pour Innov'BOULON avec :
- 24 cases à déverrouiller chaque jour de décembre
- Intégration de la carte Manus spéciale (jour 1)
- Système de points et de classement
- Éphémérides quotidiennes avec traditions
- Design moderne avec effet de neige animé
- Partage de cartes personnalisées

## 🚀 Installation

### 1. Prérequis
- Node.js 18+ ou 20+
- npm ou yarn

### 2. Installation

```bash
# Installer les dépendances avec npm
npm install

# OU avec yarn
yarn install
```

### 3. Configuration de la base de données

```bash
# Générer le client Prisma
npx prisma generate

# Créer la base de données
npx prisma db push

# Peupler la base avec les données de test
npx tsx prisma/seed.ts
```

### 4. Lancer le serveur de développement

```bash
# Avec npm
npm run dev

# OU avec yarn
yarn dev
```

L'application sera disponible sur http://localhost:3002

## 🔑 Compte de test

**Email:** test@innov-boulon.fr  
**Mot de passe:** test123

## 🏛️ Structure du projet

```
calendrier-avent-innov/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/    # Authentification NextAuth
│   │   └── calendrier/
│   │       ├── ephemerides/      # API des éphémérides
│   │       ├── progress/         # API de progression
│   │       ├── leaderboard/      # API du classement
│   │       └── share/            # API de partage
│   ├── auth/
│   │   └── signin/             # Page de connexion
│   ├── calendrier-avent/
│   │   ├── [day]/              # Page de chaque case du calendrier
│   │   └── classement/         # Page du classement
│   ├── page.tsx                # Page d'accueil (grille du calendrier)
│   ├── layout.tsx              # Layout principal
│   └── globals.css             # Styles globaux
├── components/
│   ├── ui/                     # Composants UI (Button, Card, etc.)
│   └── SessionProvider.tsx    # Provider de session
├── lib/
│   ├── auth.ts                 # Configuration NextAuth
│   ├── db.ts                   # Client Prisma
│   └── utils.ts                # Utilitaires
├── prisma/
│   ├── schema.prisma           # Schéma de base de données
│   └── seed.ts                 # Script de peuplement
└── package.json
```

## 🎮 Fonctionnalités

### 1. Calendrier Interactif
- Grille de 24 cases représentant les jours de décembre
- Déverrouillage progressif (une case par jour)
- Animation de neige
- Effets visuels sur les cases (verrouillées, disponibles, ouvertes)

### 2. Éphémérides
- Informations sur le saint du jour
- Description et traditions
- Citation inspirante

### 3. Carte Manus Intégrée
- Affichée au jour 1
- Iframe intégrée de https://cartemagic-pu4pksby.manus.space/

### 4. Système de Points
- 10 points pour l'ouverture d'une case
- Points bonus pour le partage de cartes
- Total affiché sur la page d'accueil

### 5. Classement
- Top 10 des meilleurs participants
- Nombre de cases ouvertes
- Total de points
- Mise en évidence de la position de l'utilisateur

## 💾 Base de données

### Modèles principaux

**User** - Utilisateurs de l'application
- Authentification avec email/password
- Suivi de la progression

**CalendrierProgress** - Progression de chaque utilisateur
- Cases déverrouillées
- Points accumulés
- Date d'ouverture

**CalendrierEphemeride** - Éphémérides quotidiennes
- Saint du jour
- Description, tradition, citation
- 24 entrées pour décembre

**SharedCard** - Cartes partagées
- Système de partage avec code unique
- Compteur de vues
- Points bonus

## 🎨 Personnalisation

### Changer les couleurs
Éditez `app/globals.css` pour modifier les variables CSS :

```css
:root {
  --primary: 221.2 83.2% 53.3%;    /* Bleu principal */
  --secondary: 210 40% 96.1%;      /* Gris secondaire */
  /* ... autres variables */
}
```

### Ajouter des fonctionnalités

1. **Modifier l'intégration Manus**
   - Éditez `app/calendrier-avent/[day]/page.tsx`
   - Section "Carte Manus intégrée"
   - Changez la condition `day === 1` pour d'autres jours

2. **Personnaliser les éphémérides**
   - Éditez `prisma/seed.ts`
   - Modifiez le tableau `EPHEMERIDES_DECEMBRE`

3. **Ajouter des animations**
   - Utilisez Framer Motion (déjà installé)
   - Ajoutez des animations dans les composants

## 🚀 Déploiement

### Avec Vercel (recommandé)

1. Connectez votre repository GitHub
2. Vercel détectera automatiquement Next.js
3. Ajoutez les variables d'environnement :
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`

### Avec Netlify

1. Connectez votre repository
2. Build command: `npm run build`
3. Publish directory: `.next`

### Variables d'environnement requises

```env
DATABASE_URL="file:./dev.db"  # Pour SQLite
NEXTAUTH_SECRET="votre-secret-aléatoire"
NEXTAUTH_URL="https://votre-domaine.com"
```

## 📝 License

Ce projet est créé pour Innov'BOULON.

## 👏 Support

Pour toute question ou problème :
- Ouvrez une issue sur le repository
- Contactez l'équipe Innov'BOULON

---

**Joyeux Noël avec Innov'BOULON ! 🎄✨**
