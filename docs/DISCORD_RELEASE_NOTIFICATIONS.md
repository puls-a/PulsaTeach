# Annonces Discord des mises à jour du site

Le workflow `.github/workflows/discord-deployment-announcement.yml` réagit au **succès de chaque déploiement Vercel Production**, y compris les changements documentaires. Il vérifie que `pulsateach.com` sert effectivement le bundle contenant le SHA déployé. Une preview ou un échec ne déclenche pas d'annonce. Seul le premier statut de succès d'un même déploiement est accepté ; si la version n'est plus servie pendant la fenêtre de vérification, aucune annonce n'est envoyée.

## Brancher les salons

1. Dans Discord, créer un **webhook entrant** dans chaque salon d'annonces souhaité. Limiter sa permission à ce salon.
2. Dans GitHub, ouvrir **PulsaTeach → Settings → Secrets and variables → Actions → New repository secret**. Ajouter `DISCORD_DEPLOY_WEBHOOK_URLS` pour les annonces et `DISCORD_DEVBLOG_WEBHOOK_URLS` pour le journal de développement, avec **une URL HTTPS de webhook Discord par ligne**. Les deux listes doivent utiliser des webhooks distincts. Ne pas mettre les URL dans le dépôt, une issue ou ce chat : elles permettent de poster dans les salons.
3. Vérifier sur la prochaine modification du site le job **Discord production announcements** et le message reçu dans chacun des salons. Les annonces utilisent des cartes sobres, sans emoji ni mention automatique. Le devblog reprend automatiquement le titre et la section « Summary », « Résumé », « Changements » ou « Modifications » de la PR fusionnée associée au commit. Si aucune section exploitable n'est trouvée, il affiche les catégories de fichiers touchés et renvoie aux changements, sans inventer d'explication. Les commits directs ne nécessitent donc aucun corps particulier.

Si l'un des secrets manque, le job de notification échoue avant l'envoi ; cela ne bloque pas la mise en ligne. Une erreur de destination ne divulgue pas l'URL dans les logs. En cas d'échec après un envoi partiel, inspecter les salons avant toute relance pour éviter les doublons.

Les messages utilisent des webhooks au nom « PulsaTeach » ; ils ne nécessitent pas le jeton du PulsaBot déjà utilisé pour les comptes et les progressions. Si les messages doivent absolument venir de l'identité de ce bot plutôt que d'un webhook, il faudra configurer séparément ses droits et les identifiants des salons. Aucun message réel n'est émis par les tests unitaires.

## Vérification hors ligne

`npx vitest run tests/unit/discordDeploymentAnnouncement.test.js` teste les événements autorisés/refusés, le SHA publié, les doublons, les fichiers hors site, les destinations multiples et l'absence de mentions. `npm run validate` vérifie le reste du site. Le workflow attend au maximum environ cinq minutes la propagation du bon build avant d'échouer sans publier si la version visible ne correspond pas.
