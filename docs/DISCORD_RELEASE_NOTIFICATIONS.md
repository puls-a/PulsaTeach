# Annonces Discord des mises à jour du site

Le workflow `.github/workflows/discord-deployment-announcement.yml` réagit au **succès d'un déploiement Vercel Production**. Il ne publie un message que lorsque le commit est encore la pointe de `main`, qu'il touche le site (`src/`, `server/`, `public/`, une migration ou la configuration web), et que `pulsateach.com` sert effectivement le bundle contenant ce SHA. Une PR, une preview, un échec, un changement uniquement documentaire ou un changement du bot Instagram ne déclenchent pas d'annonce. Seul le premier statut de succès d'un même déploiement est accepté.

## Brancher les salons

1. Dans Discord, créer un **webhook entrant** dans chaque salon d'annonces souhaité. Limiter sa permission à ce salon.
2. Dans GitHub, ouvrir **PulsaTeach → Settings → Secrets and variables → Actions → New repository secret**. Ajouter `DISCORD_DEPLOY_WEBHOOK_URLS` pour les annonces et `DISCORD_DEVBLOG_WEBHOOK_URLS` pour le journal de développement, avec **une URL HTTPS de webhook Discord par ligne**. Les deux listes doivent utiliser des webhooks distincts. Ne pas mettre les URL dans le dépôt, une issue ou ce chat : elles permettent de poster dans les salons.
3. Vérifier sur la prochaine modification du site le job **Discord production announcements** et le message reçu dans chacun des salons. Les annonces utilisent des cartes sobres, sans emoji ni mention automatique. Le devblog reprend le titre et le corps du commit : rédiger ce dernier en français avec des explications concrètes. S'il est vide, le message renvoie au commit au lieu d'inventer des détails.

Si l'un des secrets manque, la prochaine mise à jour du site échoue **dans le job de notification uniquement**, avant l'envoi ; elle ne bloque pas la mise en ligne. Un statut Vercel Production réussi sans changement du site est ignoré. Une erreur de destination ne divulgue pas l'URL dans les logs. En cas d'échec après un envoi partiel, inspecter les salons avant toute relance pour éviter les doublons.

Les messages utilisent des webhooks au nom « PulsaTeach » ; ils ne nécessitent pas le jeton du PulsaBot déjà utilisé pour les comptes et les progressions. Si les messages doivent absolument venir de l'identité de ce bot plutôt que d'un webhook, il faudra configurer séparément ses droits et les identifiants des salons. Aucun message réel n'est émis par les tests unitaires.

## Vérification hors ligne

`npx vitest run tests/unit/discordDeploymentAnnouncement.test.js` teste les événements autorisés/refusés, le SHA publié, les doublons, les fichiers hors site, les destinations multiples et l'absence de mentions. `npm run validate` vérifie le reste du site. Le workflow attend au maximum environ cinq minutes la propagation du bon build avant d'échouer sans publier si la version visible ne correspond pas.
