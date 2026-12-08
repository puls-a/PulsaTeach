# Annonces Discord des mises à jour du site

Le workflow `.github/workflows/discord-deployment-announcement.yml` réagit au **succès d'un déploiement Vercel Production**. Il ne publie un message que lorsque le commit est encore la pointe de `main`, qu'il touche le site (`src/`, `server/`, `public/`, une migration ou la configuration web), et que `pulsateach.com` sert effectivement le bundle contenant ce SHA. Une PR, une preview, un échec, un changement uniquement documentaire ou un changement du bot Instagram ne déclenchent pas d'annonce. Seul le premier statut de succès d'un même déploiement est accepté.

## Brancher les salons

1. Dans Discord, créer un **webhook entrant** dans chaque salon d'annonces souhaité. Limiter sa permission à ce salon.
2. Dans GitHub, ouvrir **PulsaTeach → Settings → Secrets and variables → Actions → New repository secret**. Ajouter `DISCORD_DEPLOY_WEBHOOK_URLS` avec **une URL HTTPS de webhook Discord par ligne**. Ne pas mettre les URL dans le dépôt, une issue ou ce chat : elles permettent de poster dans les salons.
3. Vérifier sur la prochaine modification du site le job **Discord production announcements** et le message reçu dans chacun des salons. Le message contient le titre du commit, le lien du site et celui du commit, sans mention automatique `@everyone` ou de rôle.

Sans secret configuré, la prochaine mise à jour du site échoue **dans le job de notification uniquement**, avec un message explicite ; elle ne bloque pas la mise en ligne. Un statut Vercel Production réussi sans changement du site est ignoré. Une erreur de destination ne divulgue pas l'URL dans les logs.

Les messages utilisent des webhooks au nom « PulsaTeach » ; ils ne nécessitent pas le jeton du PulsaBot déjà utilisé pour les comptes et les progressions. Si les messages doivent absolument venir de l'identité de ce bot plutôt que d'un webhook, il faudra configurer séparément ses droits et les identifiants des salons. Aucun message réel n'est émis par les tests unitaires.

## Vérification hors ligne

`npx vitest run tests/unit/discordDeploymentAnnouncement.test.js` teste les événements autorisés/refusés, le SHA publié, les doublons, les fichiers hors site, les destinations multiples et l'absence de mentions. `npm run validate` vérifie le reste du site. Le workflow attend au maximum environ cinq minutes la propagation du bon build avant d'échouer sans publier si la version visible ne correspond pas.
