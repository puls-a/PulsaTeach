# État des preuves de qualité — PulsaTeach

Date : 29 novembre 2026. Ce rapport sépare **inventaire**, **preuves automatisées**, **relecture locale** et **usage réel**. Les comptes d'un audit ne sont ni une note du site ni une preuve de compréhension par un apprenant. `docs/MASTER_EXECUTION_PLAN.md` reste la source active pour les priorités et le suivi détaillé.

| Dimension | Ce qui est effectivement prouvé | Limite actuelle |
| --- | --- | --- |
| Inventaire | 14 parcours dans le registre, 900 leçons, dont 234 routes de leçons indexées pour les trois formations visibles dans le catalogue ; 251 URLs publiques. | Le volume ne mesure pas la qualité ni l'achèvement de chaque leçon. |
| Code local | `npm run validate` vérifie lint, tests unitaires, audits de catalogue, apprentissage, i18n, sécurité, build et SEO. Les solutions HTML/CSS et les scénarios JavaScript concernés passent leurs vérifications ; des E2E ciblés couvrent desktop et mobile. | Certains contrôles dans les autres modules restent des tests de présence ; la conformité pédagogique ne peut être inférée des seuls tests verts. |
| Relecture éditoriale | Les modules HTML d'introduction à l'audit final et le parcours CSS ont été repris localement. Le parcours JavaScript a reçu un audit transversal et des preuves de fonctionnement ciblées ; « Validation robuste », « Async, API et résilience » et « DOM production » sont testés sur cas nominaux/négatifs. La leçon de trace et les sept actions DOM de formulaires refusent désormais les mots-clés sans résultat. | La relecture individuelle de toutes les leçons des onze autres parcours n'est pas attestée. D'autres modules JavaScript gardent des contrôles de présence. |
| Production | Le lot public précédent est vérifié sur `pulsateach.com` (commit produit `bf65e2d`, smoke 7 routes / 28 leçons ; déploiement documentaire ultérieur `0dcb993`). | La nouvelle release majeure doit encore être livrée et vérifiée ; aucune maturité « 100 % » ne découle des validations techniques. |
| Apprentissage humain | `docs/USER_TEST_PROTOCOL.md` décrit cinq séances pour la première leçon HTML, le premier quiz et la reprise, avec mesures et conditions de retest. | Aucune séance humaine, compréhension autonome ou taux de réussite réel observé. |

## Conditions pour réévaluer le produit

1. Pour chaque module revendiqué comme prêt, conserver consigne, starter en échec utile, solution FR/EN, exemples distincts, quiz aligné, cas négatifs et projet couvrant ses objectifs.
2. Vérifier la chaîne publiée sur mobile et desktop après une release contrôlée, y compris les comportements authentifiés et les erreurs réseau.
3. Réaliser et consigner les cinq séances du protocole HTML, puis corriger et retester les trois blocages les plus fréquents. Aucun résultat humain ne sera inventé.
4. Réviser la maturité globale seulement à partir de ce croisement entre revue, comportement, production et retours observés ; ne pas transformer les 900 leçons ou les tests passés en pourcentage de complétude.
