# Les finances publiques en pratique

Application Next.js de learning interne pour une formation de deux jours aux finances publiques. Le MVP contient trois mini-jeux jouables, une session simplifiée par e-mail, un historique de tentatives, des résultats participant et un tableau de bord formateur.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Composants UI inspirés de shadcn/ui
- Lucide pour les icônes
- Recharts pour les visualisations
- Zod pour la validation
- Supabase/PostgreSQL préparé via migrations et seed

## Lancement local

```bash
npm install
npm run dev
```

Ouvrir ensuite `http://localhost:3000`.

Le prototype fonctionne immédiatement en mode démonstration avec `localStorage`. Cela permet de tester les comptes, les jeux, les résultats et le tableau formateur sans provisionner Supabase.

Compte formateur de démonstration :

```text
formateur@demo.fr
```

Saisir n'importe quel prénom/nom avec cette adresse pour ouvrir une session formateur. Toute autre adresse crée un compte `trainee`.

## Variables d'environnement

Copier `.env.example` vers `.env.local` :

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
APP_COOKIE_NAME=fp_learning_session
```

## Supabase

Appliquer la migration puis les données initiales :

```bash
supabase db reset
```

Ou exécuter manuellement :

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/seed.sql`

Tables créées :

- `users`
- `games`
- `game_items`
- `attempts`
- `attempt_answers`
- `word_cloud_sessions`
- `word_cloud_entries`

Le schéma inclut relations, contraintes, index utiles et policies RLS ouvertes pour le prototype. Pour une application réelle, remplacer ces policies par des règles strictes par session et rôle.

## Authentification MVP

L'authentification est volontairement simplifiée :

- pas de mot de passe ;
- pas de validation e-mail ;
- e-mail normalisé en minuscules ;
- un e-mail correspond à un compte unique ;
- rôle par défaut `trainee` ;
- rôle `trainer` à définir en base.

Cette approche est adaptée à un MVP interne et à une démonstration en salle. Elle ne doit pas être utilisée telle quelle pour une application contenant des données sensibles.

## Activités incluses

1. **Cartographie des administrations publiques**
   - 5 organismes aléatoires
   - choix APUC/APUL/ASSO
   - maîtrise : 5/5

2. **Chronologie des finances publiques**
   - 7 événements
   - ordre chronologique + décennie
   - déplacement par glisser-déposer ou boutons
   - maîtrise : 7/7

3. **Les cinq principes budgétaires**
   - 10 concepts aléatoires parmi plus de 20
   - choix entre unité, universalité, spécialité, annualité, sincérité
   - maîtrise : 9/10

4. **Nuage de mots**
   - activité live activable par le formateur ;
   - un seul mot par envoi, sans limite de contributions par participant ;
   - affichage collectif sous forme de nuage ;
   - les contributions peuvent être réinitialisées par le formateur.

## Organisation

```text
app/                 Pages App Router
components/          Composants UI et shell applicatif
components/games/    Composants propres aux jeux
data/                Données métier initiales
hooks/               Store applicatif côté client
lib/                 Calculs, validation, Supabase, helpers
supabase/            Migration et seed
tests/               Tests unitaires Vitest
types/               Types métier
```

Les questions, réponses, explications, événements et règles principales sont centralisés dans `data/games.ts` et `lib/scoring.ts`, pas codés dans les composants visuels.

## Tests

```bash
npm run test
```

Les tests couvrent :

- normalisation des e-mails ;
- calcul des scores ;
- règles de maîtrise ;
- taux de réussite ;
- tirage aléatoire sans doublon.

## Points à personnaliser

- Brancher le store applicatif sur Supabase pour remplacer le mode démonstration `localStorage`.
- Durcir les policies RLS avant toute donnée sensible.
- Ajouter les contenus pédagogiques définitifs si les référentiels évoluent.
- Remplacer les textes internes par la terminologie exacte de l'organisation.
