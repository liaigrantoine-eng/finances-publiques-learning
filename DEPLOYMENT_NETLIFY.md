# Deploiement Netlify

Netlify supporte Next.js App Router via son adaptateur OpenNext automatique. Le projet contient `netlify.toml` avec :

- commande de build : `npm run build`
- version Node : `22`
- protection de deploiement Next : `NETLIFY_NEXT_SKEW_PROTECTION=true`

## Etapes recommandees

1. Mettre le projet sur GitHub.
2. Dans Netlify, choisir **Add new site > Import an existing project**.
3. Connecter le depot GitHub.
4. Verifier les parametres :
   - Build command : `npm run build`
   - Publish directory : laisser Netlify detecter Next.js automatiquement.
5. Ajouter les variables d'environnement si Supabase est utilise :
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `APP_COOKIE_NAME`

## Attention importante

Sans Supabase, le mode demonstration utilise `localStorage`. En ligne, les donnees restent propres a chaque navigateur et ne sont pas partagees entre formateur et stagiaires.

Pour une vraie session de formation avec plusieurs participants, il faut brancher Supabase avant de diffuser le lien.
