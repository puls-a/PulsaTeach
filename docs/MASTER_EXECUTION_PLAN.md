# PulsaTeach - plan directeur d'achevement

Statut : source de verite active
Derniere mise a jour : 2026-12-07
Objectif : transformer PulsaTeach en produit educatif public fiable, utile et honnete.

## Mandat

L'assistant prend en charge le chantier de bout en bout : audit, priorisation,
implementation, tests, documentation, verification et preparation des releases.
Il avance sans demander de micro-decisions lorsque le choix est reversible et
technique. Il demande une decision uniquement pour un cout, un secret, une
action externe irreversible ou un choix produit qui engage l'utilisateur.

Les validations automatiques ne constituent jamais, seules, une preuve de
qualite pedagogique. Une affirmation de conformite doit etre soutenue par une
lecture humaine, un test comportemental ou une mesure de production adaptee.

## Evaluation de depart

- Produit local : environ 45 % d'un excellent produit public.
- Production : environ 38 %, car les changements locaux recents ne sont pas livres.
- Risque principal : quantite de contenu superieure a la qualite effectivement relue.
- Signal d'alerte : les audits i18n et editoriaux ont passe alors que des textes
  mixtes, des quiz desalignees et des exercices pre-resolus existaient encore.

Ces pourcentages sont des estimations de pilotage, pas des metriques marketing.

Estimation de pilotage au 6 décembre 2026 : **environ 60 % (incertitude ±10 points)** d'un produit public réellement achevé. Les parcours techniques et la livraison sont avancés, mais la revue pédagogique exhaustive, l'expérience visuelle de toutes les pages et les séances avec de vrais apprenants restent incomplètes. Le pourcentage ne représente ni la proportion de leçons relues, ni un taux de réussite des utilisateurs ; il ne doit pas être publié comme une statistique produit.

Un audit expert externe du 17 novembre 2026 (`PulsaTeach-Audit.md`, fourni par l'utilisateur hors dépôt) note **7/10 le seul premier parcours HTML public observé**. Cette note ne mesure ni la qualité du site entier, ni une réussite d'apprenants ; elle ne remplace pas ces estimations et les modifications locales ci-dessous ne sont pas encore en production.

## Regles non negociables

1. Une lecon n'est terminee que si consigne, cours, starter, solution, indice et tests racontent la meme chose.
2. Une solution doit passer tous ses tests en francais et en anglais.
3. Un starter doit echouer de maniere utile sans fournir la reponse.
4. Un quiz mesure la question affichee, pas un gabarit generique reutilise.
5. Un projet couvre reellement les acquis annonces dans son module.
6. L'anglais est redige comme un contenu complet, jamais fabrique par substitutions partielles.
7. Les exemples du cours ne copient pas la solution de l'exercice.
8. Les parcours debutants n'introduisent pas de notion avancee avant de l'expliquer.
9. Les tests verifient des relations semantiques ou des comportements, pas seulement des mots presents.
10. Une fonctionnalite critique est testee sur mobile, desktop, clavier, erreur et reprise.
11. Aucune promesse de certification, progression ou resultat ne depasse ce que le produit prouve.
12. Aucun document ne declare le produit conforme sans date, commande et limite connues.

## Definition de termine

### Lecon

- contenu FR et EN relu ;
- exactitude technique verifiee ;
- prerequis coherents avec la progression ;
- starter non resolu et solution valide ;
- indice specifique a l'erreur probable ;
- tests assez precis pour refuser un faux positif evident ;
- exemple distinct de la solution ;
- navigation clavier ou comportement manuel precise lorsque necessaire.

### Module

- progression cumulative ou independance explicitement annoncee ;
- chaque quiz possede des choix et reponses alignes ;
- projet couvrant les objectifs annonces ;
- solutions et starters executes dans les deux langues ;
- tests de non-regression dedies ;
- aucune traduction mixte dans les artefacts apprenant.

### Fonctionnalite

- etats chargement, vide, succes, erreur et nouvelle tentative ;
- comportement invite, authentifie et non autorise lorsque pertinent ;
- mobile 375 px et desktop ;
- clavier, focus et lecteur d'ecran controles ;
- donnees concurrentes et requetes obsoletes gerees ;
- journalisation sans secret ni donnee personnelle inutile.

### Release

- worktree compris et changements sans rapport exclus ;
- `npm run validate` reussi ;
- tests API, E2E, accessibilite et smoke pertinents executes ;
- migration testee localement avant application distante ;
- production verifiee apres deploiement ;
- rollback identifie ;
- document d'etat mis a jour avec limites restantes.

## Ordre d'execution

### P0 - Fiabiliser les parcours publics

1. Terminer l'audit manuel HTML, modules 03 a 09.
2. Auditer integralement le parcours CSS public.
3. Auditer integralement le parcours JavaScript public.
4. Verifier que catalogue, reprise, progression, quiz et projets fonctionnent de bout en bout.
5. Refuser toute publication de lecon qui ne respecte pas la definition de termine.

### P1 - Retablir la confiance dans les controles

1. Remplacer les audits de presence par des controles semantiques.
2. Detecter le francais residuel dans les artefacts anglais.
3. Tester automatiquement que solutions et starters ont le comportement attendu.
4. Ajouter des controles d'alignement quiz/prompt/reponse.
5. Produire un rapport qui distingue quantite generee et contenu humainement relu.

### P2 - Parcours utilisateur reel

1. Tester decouverte sans compte, premiere lecon, reprise et validation.
2. Tester inscription, connexion, deconnexion et recuperation d'erreur.
3. Tester progression locale puis synchronisee.
4. Tester quiz, projet, revision et certificat sans promesse trompeuse.
5. Simplifier toute page dont l'action suivante reste ambigue.

### P3 - Qualite d'interface

1. Revue mobile et desktop de toutes les routes publiques.
2. Revue clavier, focus, contrastes, zoom et reduced motion.
3. Harmonisation typographique, espacement, formulaires et messages d'erreur.
4. Suppression des textes abstraits et des statistiques non prouvees.
5. Controle des performances avec appareils et reseaux modestes.

### P4 - Backend, donnees et exploitation

1. Revalider autorisations, RLS, validation des payloads et rate limits.
2. Tester conflits, idempotence, reprises et migrations.
3. Verifier logs, alertes, healthchecks, sauvegarde et restauration.
4. Eliminer les ecarts entre schema local, Supabase et code client.
5. Documenter les procedures de panne et de rollback reellement testees.

### P5 - Validation externe

1. Preparer un protocole pour 5 a 10 debutants.
2. Mesurer comprehension, temps de blocage, abandon et reprise.
3. Observer sans aider pendant la premiere lecon et le premier quiz.
4. Corriger les trois blocages les plus frequents avant toute expansion.
5. Recalculer l'estimation de maturite a partir des resultats observes.

### P6 - Release propre

1. Separer changements produit, contenu et medias sociaux.
2. Exclure rendus lourds et secrets.
3. Produire des commits logiques apres autorisation explicite.
4. Deployer apres autorisation explicite.
5. Verifier la production et consigner la version livree.

## Etat courant

| Chantier | Etat | Preuve | Suite |
| --- | --- | --- | --- |
| Introduction HTML 00 | Relu localement | tests bilingues et quiz specialises | conserver sous regression |
| Document HTML 01 | Relu localement | progression cumulative et projet incomplet au depart | conserver sous regression |
| Textes et sections HTML 02 | Relu localement | artefacts bilingues, projet complet, quiz specialise | conserver sous regression |
| Navigation HTML 03 | Relu localement | fragments resolus, liens cumulatifs, quiz et projet specialises | conserver sous regression |
| Medias HTML 04 | Relu localement | progression cumulative, assets locaux, alternatives, captions, transcriptions, quiz et projet bilingues | conserver sous regression |
| Listes et donnees HTML 05 | Relu localement | progression cumulative, anglais redige, quiz aligne, projet couvrant listes, tableau et valeurs machine | conserver sous regression |
| Formulaires natifs HTML 06 | Relu localement | progression cumulative, contrat de soumission, controles nommes, contraintes, quiz et projet bilingues | conserver sous regression |
| Feedback accessible HTML 07 | Relu localement | etats initiaux et dynamiques separes, templates inspectes, quiz et projet bilingues | conserver sous regression |
| SEO, partage et publication HTML 08 | Relu localement | head cumulatif bilingue, URLs coherentes, assets reels, JSON-LD valide, quiz et projet specialises | conserver sous regression |
| Projet final et audit HTML 09 | Relu localement | progression cumulative depuis HTML 08, examen specialise, projet final bilingue et audit transversal | conserver sous regression |
| Introduction CSS 00 | Relu localement | progression cumulative, preview bilingue, declarations et media queries semantiques, quiz et projet alignes | conserver sous regression |
| Selecteurs, cascade et couleurs CSS 01 | Relu localement | huit etapes cumulatives, valeurs exactes, preview bilingue, quiz et projet alignes | conserver sous regression |
| Box model et typographie CSS 02 | Relu localement | huit etapes cumulatives, contenu extreme, valeurs exactes, quiz et lab public alignes | conserver sous regression |
| Flexbox et mise en page CSS 03 | Relu localement | huit etapes cumulatives depuis CSS 02, preview mobile/desktop, ordre clavier, quiz et lab specialises | conserver sous regression |
| Grid et compositions CSS 04 | Relu localement | huit etapes cumulatives depuis CSS 03, pistes intrinseques, ordre source, quiz et lab specialises | conserver sous regression |
| Architecture de selecteurs CSS 05 | Relu localement | huit etapes cumulatives depuis CSS 04, portee et contre-exemples, quiz, projet et preuve navigateur mobile/desktop | conserver sous regression |
| Box model avance CSS 06 | Relu localement | huit etapes cumulatives depuis CSS 05, axes logiques, tokens, contenu extreme, quiz, projet et preuve navigateur | conserver sous regression |
| Navigation Flexbox CSS 07 | Relu localement | huit etapes cumulatives depuis CSS 06, sizing des groupes, repli responsive, quiz et projet avec ordre clavier | conserver sous regression |
| Zones et placement Grid CSS 08 | Relu localement | huit etapes cumulatives depuis CSS 07, zones nommees, placement sans reordonner le DOM, empilement responsive et preuve navigateur | conserver sous regression |
| Responsive mobile-first CSS 09 | Relu localement | huit etapes cumulatives depuis CSS 08, breakpoints, clamp, conteneurs, medias stables et preuve navigateur desktop/mobile | conserver sous regression |
| États interactifs accessibles CSS 10 | Relu localement | huit etapes cumulatives depuis CSS 09, focus clavier, hover, disabled, cibles de 44px et forced-colors | conserver sous regression |
| Mouvement responsable CSS 11 | Relu localement | huit etapes cumulatives depuis CSS 10, transitions et animations bornées, mouvement réduit sans perte d'information et preuve navigateur | conserver sous regression |
| Capstone CSS 12 | Relu localement | huit decisions cumulatives depuis CSS 11, integration viewport/conteneur/media, forced-colors, reduced motion et audit desktop/mobile | conserver sous regression |
| CSS public restant | Audité transversalement localement | 15 modules dans l'ordre publié ; chargeurs complets et par module alignés ; 20 E2E CSS desktop/mobile réussis | conserver sous regression |
| JavaScript public | Audité localement | solutions/starters bilingues, exemples distincts, quiz, 16 projets exécutables, previews DOM et 18 routes de module vérifiés ; E2E desktop/mobile | conserver sous régression et préparer l'observation par de vrais apprenants |
| P1 — qualité des contrôles pédagogiques | En cours | Validation, Async/résilience, DOM production, 7 actions DOM des formulaires JS, Fonctions/Tableaux livrés ; conditions/ticket/quiz Bases livrés ; variables/chaînes/logs vérifiés localement FR/EN | approfondir les relations variables/calcul et les modules encore fondés sur des marqueurs ; observer les acquis chez de vrais apprenants |
| P1 — preuves de qualité | Rapport réactualisé le 6 décembre | `docs/QUALITY_EVIDENCE.md` sépare inventaire, automatisation, relecture locale, interface, production, dépendances et apprentissage humain, avec bornes et limites datées | conserver ces catégories lors des prochaines releases ; recueillir les cinq séances du protocole et vérifier les modules non relus |
| Parcours d’apprentissage public de bout en bout | Vérifié localement | catalogue → programme → première leçon réussie → progression réellement sauvegardée → reprise au dashboard ; résultat d'examen persistant et soumission de projet depuis la leçon | conserver sous régression ; prolonger avec observation apprenant réelle |
| Premier exercice HTML — audit expert externe PT-01 à PT-06 | Lot technique terminé localement ; PT-06 non reproduit | CTA et durée à ~15 min, 5 tests précis FR/EN, solution vierge, sauvegarde et fusion facultative, liens programme nommés ; E2E desktop/mobile | retester en production après release autorisée ; observer 5 vrais utilisateurs selon `docs/USER_TEST_PROTOCOL.md` |
| Catalogue et reprise | Revue visuelle livrée le 6 décembre | PR #75, cartes alignées avec l'accueil et recherche 343/288/288 px vérifiées en production à 375/768/1440 px, route HTML et smoke ; CI 8 E2E recherche/invité/connecté desktop/mobile, 2 scans a11y et Lighthouse catalogue 93 simulé | tests de vrais apprenants et revue esthétique des autres pages |
| Interface publique | Corrigee localement | tiroir mobile plein viewport, focus, scroll et breakpoint desktop couverts par E2E | livrer puis verifier sur telephone reel |
| Anciens Reels | Retires localement | sources V3/V4, rendus, voix, campagne et publisher dedie supprimes ; videos produit V2 preservees | repartir d'un storyboard et d'une direction visuelle neufs |
| Reel HTML | Rendu localement | capture mobile reelle, doctype saisi, 5 checks valides, master vertical et SRT controles | verifier sur telephone puis publier manuellement |
| Reel nouvelle UI | Rendu localement | recit en huit actes depuis les captures accueil, catalogue et atelier ; master vertical de 41 secondes, 1 230 images decodees, SRT et quatorze images cles controlees | verifier sur telephone puis publier manuellement |
| Reel Flexbox | Brouillon non retenu | sujet écarté suite au retour utilisateur (« déjà fait ») ; master local conservé, non utilisé comme livrable de cette reprise | ne pas réutiliser pour la prochaine publication |
| Reel Sandbox | Rendu local vérifié | capture réelle : CSS change la carte, JavaScript monte à 20 XP, validation de mission ; carton de marque avec logo, URL Playground et contenu maintenu dans la zone sûre verticale | revue humaine sur téléphone avant publication manuelle |
| Reel JavaScript | Rendu local vérifié | récit réel échec→correction→2 cas réussis ; master 1080 × 1920, SRT, sept images clés, logo/CTA dans la zone centrale | revue humaine sur téléphone avant publication manuelle |
| Reel Révision active | Rendu local vérifié | session de démonstration : question, réponse vérifiée, évaluation et prochaine révision planifiée ; carton logo/CTA et zones sûres | revue humaine sur téléphone avant publication manuelle |
| Reel Défi label HTML | Prêt pour publication manuelle | hook puzzle 3 s ; interaction réelle dans `html-06-label-input-text`, mismatch `for`/`id` délibéré détecté, correction et checks 5/5 ; master 17,26 s en 1080 × 1920, SRT, logo/CTA et safe zones | placer l'URL exacte en bio, vérifier sur téléphone puis publier manuellement |
| Domaine `pulsateach.com` | Verifie en production | domaines Vercel et HTTPS valides, `www` en 308, DNS Cloudflare non proxifie, CORS et Auth Supabase alignes | conserver sous monitoring et regression |
| Securite Supabase | Verifiee en production | 15 tables serveur sans privilege client, politiques RLS explicites et TOTP actif ; advisors RLS/MFA resolus | conserver sous regression ; HaveIBeenPwned exige le plan Pro |
| Production | Vérifiée le 6 décembre 2026 | commit `fbde437`, déploiement `dpl_7GvTQhbZvzLesu7VYGbm16GN5zka` READY sur `pulsateach.com` ; accueil indigo et catalogue vérifiés en navigateur, smoke 7 routes/28 leçons à 375/1440 px | surveiller les erreurs et faire observer les parcours à de vrais apprenants ; rollback : `dpl_GEhb3R2VF4RMvuQb7Vnjqi6tNkTk` (version précédente READY, candidate au rollback) |
| Tests utilisateurs | Protocole étendu, sessions non effectuées | `docs/USER_TEST_PROTOCOL.md` couvre première leçon, quiz et reprise avec fiche de séance ; aucune personne recrutée ni observée | cinq séances (3 débutants, 2 avec notions HTML), puis revue des blocages |
| Performance du catalogue invité | Corrigée localement | appel API supprimé pour l'invité tout en conservant la synchronisation du connecté ; Lighthouse local `/catalog` : 77 → 93, LCP ~6 170 → ~3 070 ms ; E2E desktop/mobile | revérifier sur réseau et appareils réels après livraison |
| Dépendances npm | Correctif livré le 3 décembre | PR #56 fusionnée : alertes récentes `cross-spawn`, `terser` et `ws` corrigées sans rétrograder Remotion ; override `@remotion/renderer` → `ws@^8.23.0`, audits complet/production : 0 vulnérabilité ; CI qualité, E2E, Lighthouse et migrations vertes | surveiller les nouveaux avis et réévaluer l'override quand Remotion corrigera sa dépendance |
| Dépendances Python du bot Instagram | Correctif combiné livré via PR #78 | `instagrapi==3.2.24` + Pillow 13 ; `pip check`, trois tests hors ligne et CI Python dédiés réussis, anciennes PR incompatibles #49/#68 fermées ; 43 alertes Pillow encore affichées par GitHub au contrôle immédiat après fusion | contrôler la mise à jour des alertes GitHub ; aucune publication ni connexion Instagram réelle testée |
| Annonces Discord de production | Workflow initial livré ; nouveau format et source PR modifiés localement | les deux salons ont reçu un test ; nouvelles cartes et résumé automatique de PR testés hors ligne | résoudre l'échec de validation lié à l'asset supprimé, livrer puis vérifier le rendu réel dans Discord |
| Polish interface partagé | Vérifié localement | vues accueil, catalogue, inscription et ateliers capturées sur desktop/mobile après hydratation ; labels de progression Workstation entiers sur mobile, focus et surfaces cohérents ; 40 scans a11y réussis | contrôle visuel en production après release |
| Accueil — direction visuelle | Refonte PR #72 livrée et vérifiée le 6 décembre | captures à 320/375/768/1440 px, atelier illustrant code et résultat, cartes différenciées ; bande vert sombre rejetée par l'utilisateur remplacée par une palette indigo vérifiée à 375/1440 px en production | confirmer l'appréciation humaine de cette nouvelle palette, puis continuer la revue des autres pages |
| Release majeure novembre | Préparation locale validée | curriculum JavaScript comportemental, polish partagé, catalogue accéléré, dépendances assainies ; `npm run validate` 488 tests, E2E complète après lockfile 229 réussis / 45 ignorés, Lighthouse et audits | commit produit ciblé, push, déploiement et smoke production autorisés par l'utilisateur |
| Release publique HTML/CSS/JavaScript | Livrée et vérifiée techniquement | 211 E2E réussis / 45 ignorés, 468 unitaires, 31 API ; déploiement `bf65e2d`, smoke production 7 routes / 28 leçons, CORS VTT/vidéo vérifié sur `pulsateach.com` | observation de vrais apprenants encore à mener |

## Protocole de reprise automatique

Au debut de chaque session :

1. lire ce document ;
2. inspecter `git status` sans modifier les changements inconnus ;
3. prendre le premier chantier non termine de plus haute priorite ;
4. auditer avant d'editer ;
5. implementer le plus petit lot coherent ;
6. ajouter les tests qui prouvent la correction ;
7. executer les validations pertinentes puis `npm run validate` ;
8. mettre a jour la table d'etat et le journal ci-dessous ;
9. ne pas s'arreter sur une simple analyse si une correction est faisable.

## Commandes de controle

```bash
npm run validate
npm run test:api
npm run test:e2e
npm run test:a11y
npm run smoke:full
npm run audit:lighthouse
```

Toutes ne doivent pas etre lancees apres chaque modification. La commande doit
correspondre au risque modifie, mais une release exige la chaine complete utile.

## Journal

### 2026-11-05

- creation du plan directeur ;
- ajout de `AGENTS.md` pour imposer ce plan lors des reprises futures ;
- constat officiel que les anciennes matrices de conformite surestiment la qualite ;
- modules HTML 00, 01 et 02 repris manuellement ;
- validation locale avant le module 03 : 53 fichiers de tests et 291 tests reussis ;
- module HTML 03 repris : fragments uniques, navigation nommee, position courante, liens externes, contact, telechargement et skip link ;
- audit des compteurs rendu dynamique pour le glossaire ;
- validation locale actuelle : 53 fichiers de tests et 296 tests reussis ;
- module HTML 04 repris : alternatives informatives et decoratives, figures, dimensions, lazy loading, audio, video, captions, telechargements et transcriptions ;
- ajout d'assets locaux reels en FR/EN, dont SVG, WAV, WebM, VTT et programmes PDF, avec test d'existence des fichiers references ;
- suppression des fuites de correction dans les exemples et comparaisons de la pedagogie generique ;
- quiz et mini-projet medias realignes sur les objectifs du module, avec starters en echec utile et solutions valides dans les deux langues ;
- validation locale actuelle : 53 fichiers de tests et 301 tests reussis, audits, build et 229 pages prerendues valides ;
- module HTML 05 repris : choix entre ul, ol et dl, tableau nomme, thead/tbody, scope, time et data dans une progression cumulative ;
- mini-projet du planning et quiz reecrits en francais et en anglais pour couvrir toutes les relations annoncees ;
- correction d'un faux positif dans les tests HTML 00 a 04 : le filtre utilisait le type inexistant `lesson` au lieu du type reel `html` ;
- ajout de tests refusant listes de mauvais type, en-tetes sans scope, datetime absent et glossaire remplace par un div ;
- validation locale actuelle : 54 fichiers de tests et 308 tests reussis, audits, build et 229 pages prerendues valides ;
- module HTML 06 repris : action/method, labels, name/value, email requis, autocomplete, select, textarea, radios, checkbox et submit dans un formulaire cumulatif ;
- quiz et mini-projet reecrits en francais et en anglais avec quinze preuves couvrant la destination, les donnees soumises, les contraintes et l'action finale ;
- ajout de tests refusant method GET, label casse, mauvais type email, controle sans name, radios non groupes et bouton non submit ;
- validation locale actuelle : 55 fichiers de tests et 315 tests reussis, audits, build et 229 pages prerendues valides ;
- module HTML 07 repris : aide persistante, erreur apres validation, fieldset/legend, groupe desactive explique, statut poli, busy et alerte dans une progression cumulative ;
- `fieldset` retire de HTML 06 pour ne plus pre-resoudre la lecon de groupement accessible du module suivant ;
- ajout du test runtime `templateSelector` afin de verifier les instantanes invalide, busy et echec places dans des templates ;
- quiz et mini-projet reecrits en francais et en anglais avec separation explicite entre etat initial et etats apres interaction ;
- validation locale actuelle : 56 fichiers de tests et 324 tests reussis, audits, build et 229 pages prerendues valides ;
- module HTML 08 repris : title, description, canonical localise, carte Open Graph, favicon, hreflang et JSON-LD Event dans un head cumulatif ;
- metadonnees de recherche, partage et donnees structurees alignees sur le contenu visible, le lieu hors ligne et les deux URL linguistiques ;
- quiz et mini-projet reecrits en francais et en anglais, avec starters en echec utile, solutions valides et exemples distincts des corrections ;
- ajout de tests refusant titre generique, description incoherente, URL relative, image sociale locale, hreflang relatif et mauvais mode de presence ;
- verification explicite de l'existence du favicon et de l'image Open Graph dans `public/assets` ;
- delais portes a 15 secondes uniquement pour les audits HTML exhaustifs sous charge parallele, sans reduire leurs assertions ;
- stabilisation du test API de publication planifiee : marge temporelle portee de 100 ms a 1 s pour eviter qu'une requete chargee depasse sa propre date ;
- validation locale actuelle : 57 fichiers de tests et 332 tests reussis, audits, build et 229 pages prerendues valides ;
- module HTML 09 repris comme un seul livrable cumulatif depuis le head certifie en HTML 08 : squelette, navigation, contenu, interactions puis audit transversal ;
- remplacement des fragments independants et de l'image inexistante par des assets locaux, des cibles uniques, des sections nommees, deux intervenants, une video sous-titree et un planning machine-readable ;
- formulaire final redige en francais et en anglais avec controles nommes, aide resolue, statut poli et instantanes invalid/busy separes dans des templates ;
- projet final et examen specialises pour verifier relations de navigation, tableau, formulaire, feedback, metadonnees et risques residuels au lieu de simples presences de balises ;
- correction des formulations anglaises mixtes dans les metadonnees des modules HTML 08 et 09 ;
- ajout de tests refusant footer absent, fragment casse, mauvais scope, label rompu et contact factice, ainsi que de controles d'existence des medias et telechargements ;
- audit manuel local HTML 00 a 09 termine ; les tests automatiques restent une preuve de regression et non une observation utilisateur ;
- validation locale actuelle : 58 fichiers de tests et 340 tests reussis, audits, build et 229 pages prerendues valides ;
- module CSS 00 repris : role de CSS, feuille styles.css fournie par le lab, preuve visible de chargement, inspection de cascade, specificite, focus et media query dans une progression cumulative ;
- suppression des fausses preuves `rel=stylesheet`, `href=styles.css` et `DevTools` encodees dans des variables CSS ;
- preview, starters, indices, cours et exemples rediges en francais et en anglais sans recopier les solutions ;
- runtime CSS renforce : `cssDeclaration` peut verifier une valeur exacte et `cssMediaDeclaration` prouve qu'une declaration appartient a la bonne media query ;
- quiz repare avec reponse ouverte localisee et projet cumulatif couvrant variables, cascade, focus et largeur desktop ;
- point d'entree catalogue et chargeur CSS realignes sur `css-getting-started` au lieu de commencer silencieusement au module suivant ;
- ajout de tests refusant texte de mots-cles, mauvaise valeur, surcharge incoherente et declaration responsive placee hors media query ;
- validation locale actuelle : 59 fichiers de tests et 348 tests reussis, audits, build et 229 pages prerendues valides ;
- prochain chantier : module CSS `css-selectors-colors`.

### 2026-11-06

- module CSS 01 `css-selectors-colors` repris en huit etapes cumulatives : couleur, fond, bordure, graisse, lien, focus, ombre et attenuation ;
- starters raccordes au projet CSS 00 et chaque solution raccordee a l'etape suivante sans perdre la media query desktop certifiee ;
- tests runtime fondes sur selecteur, propriete et valeur exacts, avec refus des token soups, valeurs plausibles mais fausses et cibles trop larges ;
- preview, cours, erreurs frequentes, indices et exemples rediges en francais et en anglais sans fuite de correction ;
- quiz specialise sur portee, cascade, contraste et focus, puis projet cumulatif couvrant les huit decisions ;
- projet ajoute au chunk public et chargeur CSS corrige pour conserver l'ordre complet `css-getting-started`, `css-selectors-colors`, `css-box-type` ;
- ajout de `tests/unit/cssSelectorsColorsModule.test.js` avec huit regressions de structure, comportement, localisation, quiz, projet et parite runtime ;
- stabilisation des seuls workflows API et audits HTML exhaustifs qui depassaient leurs anciens budgets sous charge parallele, sans reduire leurs assertions ;
- compteurs documentaires realignes sur 584 termes bilingues et fichier de curriculum CSS declare comme contenu long dans l'audit d'architecture ;
- validation locale actuelle : 60 fichiers de tests et 356 tests reussis, tous les audits, build et 229 pages prerendues valides ;
- limite restante : avertissement non bloquant du budget CSS, avec 3,9 kB disponibles ;
- prochain chantier : module CSS `css-box-type`.
- module CSS 02 `css-box-type` repris en huit etapes cumulatives depuis le lab CSS 01 : box-sizing, padding, margin, mesure, interligne, titre fluide, contenu extreme et rayon ;
- preview bilingue enrichie avec texte long, identifiant sans espace et cartes voisines pour rendre taille, espace interieur, marge et debordement observables ;
- tests lexicaux remplaces par des declarations exactes sur la bonne cible, conservation des acquis CSS 01 et de la media query CSS 00, avec refus des mauvaises valeurs et cibles ;
- quiz specialise sur border-box, padding contre margin, mesure, line-height, clamp et overflow-wrap ;
- lab public restaure dans `cssTrackBoxTypeChunk` afin que la route indexee ne retombe plus silencieusement sur la premiere lecon ;
- ajout de `tests/unit/cssBoxTypeModule.test.js` couvrant continuite, starters, solutions FR/EN, mutations negatives, preview, quiz, lab et parite statique/runtime ;
- compteurs documentaires realignes sur 587 termes bilingues ;
- validation locale actuelle : 61 fichiers de tests et 364 tests reussis, tous les audits, build et 229 pages prerendues valides ;
- limite restante : avertissement non bloquant du budget CSS, avec 3,9 kB disponibles ;
- prochain chantier : module CSS `css-flex-layout`.
- commit produit `4b5358e` pousse sur `origin/main` et deploye automatiquement sur `https://pulsateach.vercel.app` ;
- verification production reussie : smoke sur 7 routes et 28 lecons a 375 px et 1440 px, puis controle direct de `css-box-type-lab` avec le nouveau contenu cumulatif ;
- limite d'exploitation : le token local de la CLI Vercel est expire, mais l'integration Git de production reste operationnelle.

### 2026-11-07

- direction visuelle publique reprise comme un atelier editorial : fond papier chaud, typographie serif de titre, surfaces plus plates, separateurs nets et indigo reserve aux actions ;
- accueil reecrit autour d'une preuve concrete consigne, code et tests, sans statistiques decoratives ni promesse abstraite ;
- catalogue transforme en liste lisible de formations, avec recherche, acces direct aux programmes et aide au choix conservee apres la liste ;
- page formation simplifiee autour des acquis, criteres, prerequis et modules, avec criteres de certification visibles avant evaluation ;
- workspace mobile corrige : premiere visite sur la consigne, reprise dans l'editeur seulement apres un travail reel, onglets et actions sticky, rappel de tache et hauteur CodeMirror adaptee ;
- contraste AA restaure pour les textes secondaires sur le nouveau fond et landmark `main` imbrique retire de l'accueil ;
- tests E2E realignes sur les contenus HTML certifies et sur le nouveau flux mobile, sans relacher les controles clavier, reprise, examen ou accessibilite ;
- controle visuel local effectue sur accueil, catalogue, formation HTML et lecon JavaScript, en desktop et mobile Chromium ;
- validation navigateur : 150 tests E2E reussis, 44 ignores intentionnellement selon projet ou disponibilite des parcours prives ;
- validation locale : 61 fichiers de tests et 364 tests reussis, tous les audits, build et 229 pages prerendues valides ;
- limite de release : les changements sociaux et video presents dans le worktree restent exclus de ce lot.
- commit produit `34ded0d` pousse sur `origin/main` et deploye automatiquement par Vercel ;
- verification production reussie : nouvelle interface hydratee controlee visuellement, puis smoke sur 7 routes et 28 lecons a 375 px et 1440 px ;
- limites CI independantes du lot : `npm audit` bloque sur les dependances deja signalees et le job Supabase refuse encore l'ancienne section `[inbucket]` de `supabase/config.toml`.

### 2026-11-09

- module CSS 03 `css-flex-layout` remplace par huit etapes cumulatives depuis le lab CSS 02 : conteneur flex, gap, axe transversal, distribution, wrap, axe responsive, ordre visuel limite au statut et largeur minimale du libelle ;
- starter, solutions, cours, indices, erreurs frequentes et exemples rediges en francais et en anglais autour d'une barre d'actions PulsaConf avec contenu long ;
- quiz specialise sur axes, wrap, ordre clavier et largeur minimale, puis lab public couvrant les huit decisions sans perdre les acquis CSS 00 a 02 ;
- ajout de `tests/unit/cssFlexLayoutModule.test.js` couvrant continuite, echec utile, solutions bilingues, mauvaises valeurs, mauvais breakpoint, mauvaise cible, preview, quiz, lab et parite statique/runtime ;
- controle Chromium direct de la solution a 375 px et 1440 px : aucun debordement horizontal, colonne sur mobile, ligne sur desktop, statut visuellement deplace sans changer l'ordre des boutons ;
- compteurs documentaires realignes sur 589 termes bilingues ; validation locale actuelle : 62 fichiers de tests et 372 tests reussis, audits, build et 229 pages prerendues valides ;
- les anciens Reels V3/V4, prototypes, rendus, voix, briefs et campagne Instagram automatisee ont ete retires afin de repartir d'une direction plus travaillee ; les demonstrations produit V2 et promos generiques restent disponibles ;
- regression du menu mobile reproduite : `backdrop-filter` sur le header limitait les descendants fixes a 72 px de haut ; blur retire du contenant et fermeture ajoutee au passage au breakpoint desktop ;
- tests E2E renforces sur couverture du viewport, backdrop, verrouillage/restauration du scroll, focus et redimensionnement ; controles responsive et accessibilite valides sur Chromium desktop/mobile ;
- `pulsateach.com` prepare comme origine canonique dans SEO, sitemap, robots, emails, contenus, videos et bots, avec alias Vercel conserve comme secours et callbacks Supabase doubles ;
- runbook `docs/CLOUDFLARE_DOMAIN_CUTOVER.md` ajoute ; la zone Cloudflare repond avec ses nameservers mais ne publie encore aucun A, AAAA ou CNAME, la cible DNS exacte doit etre obtenue apres ajout du domaine dans Vercel ;
- validation locale finale : 61 fichiers de tests et 364 tests reussis, audits, build, SEO, bundle et 229 pages prerendered valides ; 54 controles responsive/accessibilite reussis et 12 ignores selon projet ;
- module CSS 04 `css-grid-layout` repris en huit etapes cumulatives depuis CSS 03 : activation de Grid, pistes explicites, repeat, auto-fit/minmax, gap, flux par ligne, alignement des cellules et ancrage des pistes ;
- `grid-auto-flow: dense` remplace par un flux qui preserve l'ordre source ; starters, solutions, cours, quiz et lab rediges en francais et en anglais autour d'une galerie avec contenus variables ;
- ajout de `tests/unit/cssGridLayoutModule.test.js` couvrant continuite, echec utile, solutions bilingues, token soup, valeurs rigides, mauvaise cible, remplissage dense, preview, quiz, lab et parite statique/runtime ;
- controle Chromium direct de la solution a 375 px et 1440 px : une puis cinq colonnes, aucun debordement horizontal, alignement attendu et ordre source inchange ;
- validation locale actuelle : 62 fichiers de tests et 372 tests reussis, tous les audits, build et 229 pages prerendered valides ;
- MCP officiels Vercel et Cloudflare ajoutes a la configuration globale OpenCode et authentifies par OAuth, sans jeton stocke dans le projet ;
- `pulsateach.com` et `www.pulsateach.com` attaches au projet Vercel `pulsateach`, avec redirection permanente de `www` vers l'apex ;
- zone Cloudflare activee avec deux A d'apex et un CNAME `www` fournis par Vercel, en mode DNS only et TTL automatique ; propagation publique, HTTPS et certificat verifies ;
- variable Vercel Production `PULSATEACH_ALLOWED_ORIGINS` alignee sur le domaine principal et l'alias de secours ; le smoke pre-release confirme que le build precedent doit encore etre remplace pour publier le canonical ;
- release `a8182b4` poussee sur `main` et deployee avec succes par Vercel ; canonical principal servi aussi depuis l'alias de secours ;
- smoke production reussi sur 7 routes et 28 lecons, a 375 px et 1440 px, avec callback Auth, CORS, HTTPS et redirection `www` verifies ;
- configuration Auth Supabase distante alignee sur `https://pulsateach.com` et ses callbacks sans modifier Discord, OAuth Server, SMS ni pooler ; section locale obsolete `[inbucket]` renommee `[local_smtp]` ;
- migration RLS testee par deux reconstructions locales completes puis appliquee en production : 15 politiques de refus explicites, aucun privilege `anon`/`authenticated`, acces `service_role` preserve et advisor RLS vide ;
- MFA TOTP active sans SMS ni cout additionnel et advisor MFA resolu ; protection HaveIBeenPwned non activable sur le plan Supabase Free, maintien du plan confirme par l'utilisateur ;
- trois index peu utilises restent sous observation : leur suppression sur une production encore peu chargee ne serait pas justifiee par le seul advisor informatif ;
- nouveau Reel HTML produit depuis une capture responsive actuelle : hook anti-tutoriel passif, saisie reelle du doctype, preuve `Tests 5/5`, CTA `Montre ton essai`, master 1080 x 1920 de 17 secondes et SRT ;
- Reel de presentation de la nouvelle UI reconstruit apres un second retour sur sa duree et sa finition : huit actes distincts sur le probleme, les principes, l'accueil, la recherche, le programme, l'atelier, la preuve 5/5 et le feedback ; bande-son stereo arrangee par sequence, master 1080 x 1920 de 41 secondes, SRT et quatorze images cles controlees ;
- pipeline UI renforce : le rendu est refuse si `ffprobe` ne decode pas exactement les 1 230 images attendues ;
- master UI lu jusqu'a la fin dans Chromium en 1080 x 1920 ; validation locale finale : 62 fichiers de tests et 372 tests reussis, tous les audits, build et 229 pages prerendered valides ;
- module `css-selectors` repris en huit etapes cumulatives depuis le lab Grid : portee de composant, enfant direct, variante, attribut, regroupement, exclusion, focus visible et faible specificite ;
- anciennes definitions statique et runtime divergentes supprimees au profit d'une source partagee, d'un chunk public dedie, d'un quiz bilingue de six questions et d'un projet couvrant les huit decisions ;
- validation CSS durcie contre les proprietes prefixees factices ; starters en echec utile, solutions FR/EN, mauvaises cibles, token soup, focus masque, continuite Grid et parite statique/runtime couverts par huit tests unitaires ;
- preuve Chromium desktop et mobile reussie : portee locale, enfant direct, carte partenaire intacte, focus clavier visible et absence de debordement ;
- compteurs publics realignes sur 883 lecons totales, 217 lecons publiques, 234 URLs et 588 termes bilingues ; validation locale actuelle : 63 fichiers et 380 tests reussis, tous les audits, build et 234 pages prerendered valides ;
- module `css-box-model` repris en huit etapes cumulatives depuis le projet Selecteurs : border-box, interligne, token d'espace, inline-size, contenu sans espace, padding logique, taille intrinseque et rayon ;
- anciennes definitions statique et runtime divergentes supprimees au profit d'une source partagee et d'un chunk public dedie ; cinq IDs publics conserves, trois pratiques ajoutees, quiz bilingue de six questions et projet transversal ;
- huit tests unitaires couvrent continuite CSS 05, starters en echec utile, solutions FR/EN, mauvaises cibles et valeurs, token soup, masquage interdit, quiz, projet et parite statique/runtime ;
- preuve Chromium desktop et mobile reussie : token calcule, padding logique, taille bornee, identifiant complet, carte partenaire intacte, Grid, focus clavier et absence de debordement ;
- compteurs publics realignes sur 886 lecons totales, 220 lecons publiques, 237 URLs et 585 termes bilingues ; validation locale actuelle : 64 fichiers et 388 tests reussis, tous les audits, build et 237 pages prerendered valides ;
- module `css-flexbox` repris comme navigation PulsaConf cumulative depuis le projet Box Model : conteneur, gap, alignement, distribution, repli, flex sizing des groupes et axe mobile/desktop ;
- definitions statique/runtime dupliquees retirees et route dediee creee ; trois IDs d'exercices existants conserves, cinq pratiques ajoutees, quiz bilingue specialise et projet avec rubric a quatre preuves ;
- huit tests unitaires couvrent continuite, echec utile, solutions localisees, valeurs et cibles, quiz, projet et parite runtime ; E2E Chromium desktop/mobile confirme axe responsive, label complet, controles non compresses et ordre Tab ;
- compteurs publics realignes sur 891 lecons totales, 225 lecons publiques, 242 URLs et 578 termes bilingues ; validation locale actuelle : 65 fichiers et 396 tests reussis, tous les audits, build et 242 pages prerendered valides ;
- module `css-grid` repris après `css-grid-layout` comme parcours de placement éditorial : zones nommées, colonnes utiles, placement de régions, alignement et template mobile à une colonne ;
- ancien module statique/runtime réduit à trois exercices supprimé au profit d'une source partagée et d'un chunk dédié ; trois IDs historiques conservés, cinq pratiques ajoutées, quiz bilingue et projet final ;
- huit tests unitaires vérifient continuité CSS 07, solutions FR/EN, starters en échec utile, mutations de zones et valeurs, ordre source, quiz, projet et parité runtime ; Playwright desktop/mobile valide template calculé, placement, DOM et tabulation ;
- compteurs publics recalculés : 896 leçons totales, 230 leçons publiques, 247 URLs et 578 termes bilingues ; validation locale actuelle : 66 fichiers et 404 tests réussis, tous les audits, build et 247 pages prérendues valides ;
- module `css-responsive` repris en huit étapes cumulatives depuis le projet Grid : largeur bornée avec box-sizing, mesure de texte et image robuste, breakpoint, fallback mobile, clamp, container-type/query et auto-fit ;
- validation runtime `cssContainerDeclaration` ajoutée pour vérifier le sélecteur, la propriété et la condition dans le bon conteneur ; le script d'audit pédagogique vérifie aussi ce test dans les solutions ;
- huit tests unitaires couvrent IDs publics, chaîne cumulative CSS 08, starters FR/EN, mutations de breakpoint et conteneur, quiz, lab et parité ; Playwright desktop/mobile confirme absence de débordement, ratio média et reflow quand la largeur de carte change ;
- compteurs publics confirmés à 896 leçons totales, 230 leçons publiques, 247 URLs et 580 termes bilingues ; validation locale actuelle : 67 fichiers et 412 tests réussis, tous les audits, build et 247 pages prérendues valides ;
- module `css-a11y-states` repris en huit étapes cumulatives depuis Responsive : focus-visible, contour et offset, hover sans reflow, état disabled explicite, cible minimale, contraste lisible et forced-colors ;
- définition générée remplacée par un module spécialisé dans le chunk responsive, en gardant les huit IDs de pratique et le quiz public ; les nouvelles règles utilisent une classe d'exercice dédiée pour laisser le focus certifié précédent vérifiable ;
- huit tests unitaires vérifient la chaîne CSS 09, solutions bilingues, starters en échec utile, mauvais état/cible, quiz, lab et parité ; Playwright Chromium desktop/mobile teste hover, focus visible, action disabled non tabulable et focus en forced-colors ;
- compteurs publics confirmés à 896 leçons totales, 230 leçons publiques, 247 URLs et 580 termes bilingues ; validation locale actuelle : 68 fichiers et 420 tests réussis, tous les audits, build et 247 pages prérendues valides ;
- module `css-motion` repris en huit étapes cumulatives depuis États accessibles : transition ciblée, transform sans reflow, hover informatif, reduced-motion, animation finie, origine, will-change prudent et réduction du mouvement des actions ;
- ancien contenu générique remplacé par une source partagée dans le chunk responsive ; huit IDs de pratique préservés, quiz spécialisé et lab qui conserve le statut et le focus ;
- huit tests unitaires couvrent progression, starters bilingues, mauvaises propriétés, animation infinie, désactivation du mouvement et parité statique/runtime ; Playwright desktop/mobile vérifie hover normal, animation bornée, préférence réduite et absence de débordement ;
- audit dupliqué du registre CSS corrigé en retirant l'entrée Motion ajoutée au mauvais groupe ; les statistiques restent à 896 leçons totales, 230 publiques, 247 URLs et 580 termes ;
- budget bundle spécialisé pour le contenu CSS ajouté : 300 Ko brut et 100 Ko gzip, tout en maintenant les budgets globaux et de routes ; `npm run validate` passe avec 69 fichiers et 428 tests, tous les audits et build ;
- `css-capstone` repris comme projet de fin de parcours au lieu de huit tests de présence : système intégrant tokens, pistes fluides, container queries, médias, focus, forced-colors et reduced-motion ; IDs d'exercices et `css-capstone-lab` conservés ;
- ajout de huit tests unitaires de progression, mutations ciblées, quiz, contenu et parité runtime ; Playwright desktop/mobile vérifie 375px, composition, dimensionnement du conteneur, média, tabulation, forced-colors et reduced motion ;
- métadonnées pédagogiques dédiées ; `npm run validate` réussi : 70 fichiers, 436 tests, tous les audits et build de 247 pages ; les compteurs catalogue et glossaire restent inchangés ;
- prochain chantier produit : module CSS `css-responsive-motion` ; un troisième format social attendra les premiers résultats observés des deux Reels.

### 2026-11-14

- reprise du pipeline Reels après inspection du worktree : changements préexistants Supabase, CSS, scripts, briefs et médias laissés en place ; aucun artefact ignoré n'a été supprimé ;
- le plan demandait d'attendre des retours observés sur les deux premiers Reels ; aucun résultat de publication n'étant présent dans le dépôt, le nouveau lot reste une démonstration produit vérifiable et ne formule aucune affirmation d'audience ;
- concept proposé à partir des captures réelles disponibles : « Deux axes. Une cible. », démonstration verticale de l'arène Flexbox avec saisie de `justify-content` et `align-items`, niveau 1 validé et niveau 2 ouvert ;
- ajout de `video/reels/FlexboxProof.jsx`, `scripts/render-reel-flexbox-proof.mjs`, commande `video:reel:flexbox` et brief `docs/social/PULSATEACH_REEL_FLEXBOX.md` ; le rendu est configuré en 1080 × 1920, 30 i/s, H.264/AAC stéréo, 1 050 images, SRT et sept images clés ;
- rendu vérifié avec ffprobe : 35,05 s, 1 050 images H.264 1080 × 1920 à 30 i/s, AAC 48 kHz stéréo ; sept images clés contrôlées visuellement, SRT aligné sur les repères de capture ;
- master lu jusqu'au marqueur `ended` dans Chromium (35,05 s, 1080 × 1920) ; reflet du titre partiellement coupé masqué dans le cadre de capture et texte de repère maintenu visible ;
- vérification restante avant diffusion : revue humaine sur un téléphone réel et collecte de retours ; publication Instagram manuelle uniquement.
- retour utilisateur sur la première proposition : le sujet Flexbox avait déjà été traité et le carton final manquait de marge Instagram et du logo ; le brouillon Flexbox reste localement conservé mais n'est pas retenu pour ce livrable ;
- remplacement du sujet par le Playground Sandbox, à partir de la capture verticale source : modification CSS observée, compteur XP à 20 après deux clics et mission effectivement validée ;
- nouveau master `pulsateach-sandbox-proof.mp4` : 1 097 images, 36,63 s, 1080 × 1920 à 30 i/s, H.264 et AAC stéréo 48 kHz ; SRT, sept images clés et musique originale générée ;
- direction et fin retravaillées : logo couleur en plaque claire, cartouche code/rendu, CTA `Essaie le Playground`, URL `pulsateach.com/playground` ; textes et actions clés entre y=250 et y=1580 pour garder les marges haut/bas des Reels ;
- ffprobe confirme l'export ; lecture complète Chromium jusqu'à `ended` à 36,63 s et sept captures de lecture inspectées, dont la dernière frame avec logo et URL CTA ;
- `npm run validate` réussi après cette reprise : 70 fichiers/436 tests, audits, build et pré-rendu de 247 pages ; vérifications de syntaxe vidéo et lecture Chromium terminées ;
- seule vérification avant diffusion : revue humaine sur un téléphone réel ; publication Instagram manuelle uniquement.
- demande de qualité sur le prochain Reel : construire un vrai arc narratif échec→correction→preuve, conserver davantage de marge Instagram et améliorer le carton final de marque ; sujet choisi à partir de la vraie capture JS Arena, distinct du Reel Sandbox ;
- nouvelle composition `video/reels/JavaScriptProof.jsx` : hook « Toujours right ? », échec observable, correction de `target.x > 50`, validation réelle des deux coordonnées et carton final avec logo, code corrigé, cas gauche/droite, CTA et URL `/js-arena` ; éléments importants composés dans la zone centrale verticale ;
- nouveau pipeline `scripts/render-reel-javascript-proof.mjs` et commande `video:reel:javascript` ; master `pulsateach-javascript-proof.mp4` de 1 014 images, 33,86 s, 1080 × 1920 à 30 i/s, H.264/AAC stéréo ; SRT et sept images clés ;
- scènes inspectées : état initial avec alerte de test, logique corrigée, test vert des deux cas et dernier écran de marque ; lecture Chromium jusqu'à `ended`, durée 33,856 s et sept captures de lecture revues ;
- `npm run validate` réussi après le Reel JavaScript : 70 fichiers de tests, 436 tests, audits, build et pré-rendu 247 pages ; vérifications de syntaxe des scripts vidéo réussies ;
- vérification restante : revue humaine sur téléphone avant toute diffusion ; publication Instagram manuelle uniquement.
- nouveau sujet demandé ensuite : révision active, avec une narration courte et sans reprendre Sandbox, JavaScript ou Flexbox ; la session source est signalée comme démonstration pour ne pas la présenter comme un résultat apprenant réel ;
- nouvelle composition `video/reels/ReviewProof.jsx` : hook par question, carte à réviser, réponse sélectionnée puis vérifiée, évaluation du rappel et planification de la prochaine révision ; carton final distinct avec logo, trois étapes et URL `/review` ;
- ajout de `scripts/render-reel-review-proof.mjs`, commande `video:reel:review` et brief `docs/social/PULSATEACH_REEL_REVIEW.md` ; master `pulsateach-review-proof.mp4`, 754 images, 25,19 s, 1080 × 1920 à 30 i/s, H.264/AAC stéréo, SRT et sept images clés ;
- vérification ffprobe réussie ; lecture Chromium jusqu'à `ended` à 25,195 s, résolution 1080 × 1920 et sept captures Chromium inspectées, dont la fin avec logo et URL CTA ;
- `scripts/verify-reel-chromium.mjs` accepte maintenant des Reels courts dès 20 s afin de vérifier le master Révision ;
- `npm run validate` réussi après cette composition : 70 fichiers de tests, 436 tests, audits, build et pré-rendu de 247 pages ; lecture Chromium et captures de scène complètes ;
- revue humaine sur téléphone avant diffusion ; publication Instagram manuelle uniquement.
- reprise après demande de carte blanche pour un Reel orienté clics : format défi pour débutants, hook « Le label ne fait rien ? », énigme `for`/`id`, clic réel, échec des checks puis réussite 5/5 après correction ; le défaut est injecté uniquement dans la démonstration, il ne décrit pas un bug de production ;
- capture dédiée de la leçon `/learn/html/html-native-forms/html-06-label-input-text` générée par `scripts/capture-reel-label-challenge.mjs` ; le script vérifie dans Chromium que le mauvais couple ne transfère pas le focus, que la correction passe les tests et produit 5/5 ;
- composition `video/reels/LabelChallengeProof.jsx` et pipeline `scripts/render-reel-label-challenge.mjs`, commande `npm run video:reel:label-challenge` ; master `pulsateach-label-challenge.mp4`, 516 images, 17,26 s, 1080 × 1920 à 30 i/s, H.264/AAC stéréo, SRT et huit images clés ;
- la légende invite à répondre avant la révélation ; commentaire de correction prêt à épingler ; URL bio documentée : `https://pulsateach.com/learn/html/html-native-forms/html-06-label-input-text` ;
- ffprobe confirme les caractéristiques ; Chromium lit le master jusqu'à `ended` à 17,258 s, puis les sept captures de lecture sont inspectées, notamment le hook, l'échec, la réussite et la dernière image ;
- limite de diffusion : le bio link doit être mis à jour et la publication doit être effectuée manuellement par l'utilisateur ; cette session n'a pas d'accès Instagram ; aucune publication n'a été faite.
- module CSS `css-responsive-motion` repris comme intégration finale responsive et mouvement : huit étapes cumulatives depuis les acquis du capstone, conteneur distinct du viewport, médias stables, identifiant extrême, hover sans reflow et préférence reduced-motion ; IDs d'exercices, quiz et projet final conservés ; ancienne définition concurrente retirée du chunk public ;
- ajout de tests unitaires bilingues sur starters non résolus, solutions, mutations de breakpoint/conteneur/média/mouvement, alignement des six questions, rubric du projet et parité du chargeur ; E2E Chromium desktop/mobile confirme reflow de carte à 20/30rem, ratio média, visibilité du statut, hover réduit et absence de débordement ;
- l'audit CSS exécute désormais les tests runtime des solutions en français et anglais ; cette vérification a révélé que le starter du premier exercice Capstone contenait déjà toutes les corrections : limité au scaffold initial pour rétablir une progression réellement cumulative ;
- compteurs recalculés : 900 leçons totales, 145 leçons CSS, 234 leçons publiques, 251 URLs et 579 termes bilingues ; `npm run validate` réussi : 71 fichiers et 444 tests, tous les audits et build/prérendu de 251 pages ;
- prochain chantier : `css-advanced-responsive`, puis audit transversal des routes CSS avant JavaScript public.
- module CSS `css-advanced-responsive` réécrit en cinq exercices cumulatifs depuis le projet Responsive-Motion : échelles fluides, token d'espacement, cadrage média, conteneur nommé et navigation défilable ; IDs historiques des exercices, quiz et projet conservés ; ancienne définition générique retirée ; route dédiée au module ajoutée ;
- tests unitaires bilingues vérifient les starters non résolus, la continuité, les mutations sémantiques, les choix du quiz, les preuves du projet et le chargeur ; E2E Chromium desktop/mobile vérifie ratio/cadrage image, reflow de la carte à 16/20rem, overflow contenu et navigation clavier ;
- le remplacement de contenu change le glossaire courant de 579 à 573 termes; README et `ROADMAP_EVIDENCE.md` réalignés ; les compteurs restent à 900 leçons globales, 145 CSS, 234 leçons publiques et 251 URLs ;
- le nouveau contenu CSS pousse le chunk brut à 318,2 kB avec 86,5 kB gzip ; plafond brut du chunk de contenu avancé porté de 300 à 330 kB, en conservant la limite de transfert gzip à 100 kB ; bundle, route maximale gzip à 277,9 kB et toutes les validations passent ;
- `npm run validate` réussi : 72 fichiers, 451 tests, tous les audits, build et pré-rendu de 251 pages ;
- prochain chantier : audit CSS transversal de toutes les routes publiques avant la reprise complète du parcours JavaScript.
- audit CSS transversal effectué : registre, ordre publié, chargement complet, chargeur direct des 15 modules, ID de départ catalogue et séquences de leçons concordent ; smoke complet : 23 routes et 12 endpoints API ; 20 E2E CSS réussis sur Chromium desktop/mobile ;
- `npm run validate` réussi après ajout du contrôle transversal : 73 fichiers et 454 tests, tous les audits, build et pré-rendu de 251 pages ;
- prochain chantier prioritaire : audit complet du parcours JavaScript public.
- première passe de l'audit JavaScript : le helper `starterFrom` livrait la solution entière pour les snippets courts ; les 39 starters exacts ont été convertis en vrais points de départ, les cinq projets manuels complétés et le comportement testé ;
- les modules JavaScript générés couvrent maintenant les résultats d'exécution pour variables, conditions, collections, chaînes, async, stockage et capstone ; exemples de cours vérifiés distincts des solutions ; examen des quiz confirme prompts bilingues, réponses valides et types variés ;
- false positives corrigés : retrait des checklists de tokens ajoutées aux solutions des modules de hardening, contrôles recentrés sur les contrats réels, solutions du dashboard API et du lab final complétées avec données et états nécessaires ; rubrics anglaises des projets étendues à quatre critères ;
- le worker JavaScript attend maintenant les assertions asynchrones, restreint `fetch` aux routes de mock locales et prend en charge les signaux console ; E2E réels vérifient client API, compteur, modale clavier/Escape, renderer, formulaires, événements storage et preview capstone : 22 tests desktop/mobile réussis ;
- `npm run validate` réussi : 74 fichiers, 459 tests, tous les audits, build et pré-rendu de 251 pages ; `npm run smoke:full` réussit sur 23 routes et 12 endpoints API ;
- audit local JavaScript terminé pour cette passe : 18 routes d'ouverture vérifiées desktop/mobile, solutions bilingues et starters en échec utile vérifiés pour les 141 leçons, quiz alignés, exemples distincts et 16 projets munis d'assertions comportementales ;
- P0 parcours public vérifié localement par scénarios complémentaires ; prochaine priorité : P1, remplacer les tests de présence restants par des assertions comportementales et des validations de contenu plus précises.
- le test `learner-flow.spec.js` ne sème plus artificiellement une progression : il part du catalogue HTML, ouvre le programme, réussit réellement les cinq assertions de la première leçon, confirme le stockage de la progression puis reprend la leçon suivante depuis le dashboard ;
- `quiz.spec.js` vérifie la persistance locale du score et de l'évidence de réussite sans exposer le score dans le payload d'examen ; `project-review.spec.js` suit le CTA depuis un projet réellement passé et vérifie le préremplissage de son ID canonique ;
- les parcours catalogue→leçon→reprise, examen et soumission de projet passent sur Chromium desktop/mobile ; smoke complet : 23 routes et 12 endpoints API ;
- `npm run validate` réussi après les scénarios : 74 fichiers de tests, 459 tests, tous les audits, build et pré-rendu de 251 pages ; les prochains retours qualité devront venir d'observations avec de vrais apprenants.

### 2026-11-17 — retour d'audit externe sur l'entrée HTML

- Trois documents fournis dans Téléchargements ont été lus : `PulsaTeach-Audit.md` (navigation expert Chrome FR sans compte, avis 7/10 limité au premier parcours), `PulsaTeach-Brief-Agents.md` (PT-01 à PT-06) et `PulsaTeach-Tests-Utilisateurs.md` (protocole proposé, aucune session menée). Leur diagnostic est confronté au code local plutôt que traité comme une conformité établie.
- PT-01 confirmé : les deux CTA annonçaient 10 min alors que le premier exercice durait 40 min. Les deux désignent désormais explicitement le **premier exercice** estimé à ~15 min, durée du contenu alignée ; les compteurs « 1/79 étapes du projet PulsaConf » et « 0/83 leçons de la formation » sont distingués dans l'atelier FR/EN.
- PT-02/PT-04 confirmés : le test h1 n'imposait pas `main` contrairement au libellé « Contrôle main titre » ; premier exercice et retour reformulés autour des balises h1/p et de leurs textes exacts. Le starter échoue 3/5, les cas avec/sans `main` réussissent 5/5, les mauvaises cibles ou style/script sont refusés. Les exemples ne reprennent plus la solution, la correction décrit ces deux rôles et l'aide d'échec indique l'action minimale FR/EN.
- PT-03 confirmé et corrigé dans la consigne : sauvegarde automatique locale, validation des tests et fusion facultative de version sont désormais distinguées. E2E : code sauvegardé et repris sans fusion après navigation/rechargement, XP stable après deuxième validation, double fusion identique sans nouvelle version ; une modification ultérieure garde la possibilité d'un nouveau jalon (test unitaire).
- PT-05 confirmé et corrigé : chaque lien « Voir le programme / View curriculum » expose maintenant le nom de sa formation. PT-06 : le HTML pré-rendu local contient d'emblée le bon titre et la bonne description, et les titres hydratés FR/EN sont corrects en navigateur ; le flash transitoire rapporté en production n'est pas reproduit par ces tests et reste à recontrôler sur la version publiée.
- Tests : `npx vitest run tests/unit/htmlFirstEntryAudit.test.js tests/unit/projectThreadDocument.test.js`, 7 tests réussis ; `npx playwright test tests/e2e/html-first-entry-audit.spec.js --workers=2`, 8 réussis desktop/mobile FR/EN ; `npm run validate`, 75 fichiers/464 tests, audits et build de 251 pages réussis. Deux avertissements ESLint non bloquants concernent un script de Reel tiers préexistant au lot. `docs/USER_TEST_PROTOCOL.md` décrit les cinq séances et les métriques de première modification/test après modification, sans revendiquer d'observation humaine.
- Clôture du lot technique : la validation d'un code fraîchement saisi sauvegarde maintenant immédiatement la version courante avant la navigation (indépendamment du délai d'autosauvegarde) ; scénario de sortie rapide et retour après rechargement ajouté sur desktop/mobile. `npx playwright test tests/e2e/html-first-entry-audit.spec.js --workers=2` : 10 réussites ; `npm run validate` : 75 fichiers, 464 tests, audits et build réussis sans avertissement ESLint. Le comportement utilisateur réel et le flash transitoire signalé en production ne peuvent être conclus depuis ces seuls contrôles locaux ; release et tests humains restent des étapes distinctes.

### 2026-11-17 — Reel défi HTML orienté interaction

- format choisi en autonomie après autorisation « carte blanche » : mini-défi « Le label ne fait rien ? », conçu pour susciter une réponse avant la révélation, plutôt qu'une visite de fonctionnalités ;
- sujet audité dans la leçon réelle `html-06-label-input-text` : `label[for]` doit référencer l'`input[id]` ; capture produite par clic Playwright dans l'aperçu et par les tests natifs de la leçon ; le mismatch est volontairement injecté pour le défi, pas issu de la production ;
- état faux : clic du label sans transfert de focus, 0/5 checks ; correction du seul `id` puis validation 5/5 ; la démo vérifie ces états et s'arrête si la preuve n'apparaît pas ;
- master `docs/media/reels/pulsateach-label-challenge.mp4` : 516 images, 17,258 s, 1080 × 1920 à 30 i/s, H.264/AAC stéréo, SRT et huit images de contrôle ; carton final avant/après, logo, CTA « Trouve le bug · lien en bio » et marges Instagram ;
- légende, commentaire épinglé, texte alternatif et destination du lien de bio préparés dans `docs/social/PULSATEACH_REEL_LABEL_CHALLENGE.md` ;
- ffprobe confirme la vidéo ; Chromium termine la lecture à 17,258 s et sept captures de lecture ont été inspectées ; `npm run validate` réussi : 75 fichiers/464 tests, audits et build de 251 pages ; `npm run lint` relancé sans avertissement après retrait de deux variables inutilisées du renderer ;
- aucune publication effectuée : placer la leçon `/learn/html/html-native-forms/html-06-label-input-text` dans la bio, prévisualiser sur un téléphone puis publier manuellement ; aucun accès Instagram n'est disponible dans cette session.
- hook enrichi pour un puzzle de 3 secondes : les snippets `for="full-name"` et `id="display-name"` sont visibles ensemble avant que la démo produit montre le défaut ;
- dernière passe ffprobe/Chromium : source native 864 × 1152 de 9,2 s ; master 516 images, 17,258667 s, 1080 × 1920 à 30 i/s, H.264/AAC stéréo ; lecture jusqu'à `ended` et sept captures Chromium inspectées ;
- `npm run validate` réussi sans avertissements ESLint : 75 fichiers/464 tests, audits et build de 251 pages ; aucune publication distante effectuée.

### 2026-11-17 — P1 : validation robuste JavaScript

- Après l'audit P0, `js-validation-hardening` restait vérifié principalement par une liste de mots-clés ; le score acceptait notamment des valeurs impossibles et confondait un taux réel de 69,5 % avec son affichage arrondi à 70 %. Trois exercices, le projet et le quiz conservent leurs IDs et sont repris dans `src/content/jsValidationModule.js` avec contrats explicites et sorties testées, sans exiger l'emploi artificiel de `map`, `filter` ou `structuredClone`.
- Scénarios nominaux et négatifs en FR/EN : nom/email nettoyés sans mutation, XP numérique non négatif, titre/slug/niveau normalisés, scores entiers dans `[0, total]`, seuil de passage sur la proportion brute et blocage de toute inscription dont l'un des trois contrôles échoue. Les starters FR/EN restent non résolus et les exemples ne recopient pas les solutions. Les anciennes implémentations de validation non utilisées ont été retirées du générateur.
- `tests/unit/jsValidationModule.test.js` refuse aussi les mutations qui laissent passer XP négatif, slug invalide, scores au-delà du total, seuil arrondi et inscription invalide ; `tests/e2e/js-validation-hardening.spec.js` rejoue score et projet sur Chromium desktop/mobile (4 réussites). Les métadonnées du module reflètent le seuil 69,5/70/100 % ; le glossaire courant compte 574 termes bilingues.
- `npm run validate` réussi : 76 fichiers, 468 tests, audits, build et 251 pages pré-rendues. `docs/QUALITY_EVIDENCE.md` sépare maintenant inventaire, preuves automatiques, relectures locales, production et apprentissage humain ; il ne présente pas ces chiffres comme un pourcentage de maturité. Le reste du P1, les sessions avec de vrais utilisateurs et une release contrôlée restent des chantiers distincts.

### 2026-11-17 — préparation de la release publique

- Suite E2E exhaustive sous deux workers : 211 réussites, 45 scénarios ignorés selon projet ou disponibilité, aucun échec ; correction de la synchronisation éditeur/état, tests mobile et validation d'un code saisi immédiatement.
- Aperçu HTML isolé : images et vidéo chargées depuis l'origine applicative ; les pistes VTT dans `about:srcdoc` exigeaient en outre CORS. Les vidéos avec piste sont chargées en mode anonyme, et seuls les médias statiques `.vtt`, `.webm`, `.wav` ont un en-tête CORS en développement et dans la configuration de livraison. E2E vérifie le chargement réel de la piste sur desktop et mobile ; la CSP continue de refuser les connexions réseau du code utilisateur et l'iframe garde une origine opaque.
- `npm run validate` réussi : 76 fichiers, 468 tests, audits d'architecture/sécurité/contenu, build et 251 pages pré-rendues ; `npm run test:api` : 31 réussites ; `npm run smoke:full` : 23 routes et 12 endpoints API. Ces contrôles ne constituent pas une observation d'apprenants réels.
- Reste à isoler les fichiers produit de la campagne Reels et des changements Supabase locaux, livrer la version autorisée et vérifier le site en production.
- Commit produit `478bd5b` poussé sur `main`, en excluant les travaux Reels et Supabase. Le déclenchement explicite du build Vercel a refusé le motif générique d'en-tête (`invalid_header`) avant de créer un déploiement ; la configuration a été réduite aux cinq chemins de médias PulsaConf exacts. Le correctif doit être livré et vérifié avant toute déclaration de mise en production.
- Correctif `bf65e2d` poussé et déployé explicitement depuis ce SHA : `dpl_5xds4bnV9b85J7mQ8VEvCJEGZtbo` est READY, alias `pulsateach.com` attaché sans erreur. `npm run smoke:production` réussit sur 7 routes principales et 28 leçons à 375 et 1440 px ; les réponses HTTPS de la piste française (`text/vtt`) et de la vidéo (`video/webm`) renvoient 200 avec `Access-Control-Allow-Origin: *`. Ancienne version production `dpl_2oAKeuWrtyxVZCaNafaUjA5zByLM` conservée comme cible de rollback. Les 45 E2E ignorés et les tests humains non menés ne sont pas comptés comme preuves de réussite.

### 2026-11-18 — P1 : résilience async JavaScript

- `js-async-resilience` repris localement sans modifier les cinq IDs publics : trois leçons, lab et quiz spécialisés remplacent les contrôles de présence et le quiz de gabarit. Les exemples du cours restent distincts de la correction et les starters FR/EN échouent utilement.
- Scénarios exécutés sur réponse 200, corps JSON valide/invalide, 401/404/500/503, panne réseau, annulation de requête bloquée, libération du timer, absence de données partielles, ordre des trois endpoints et une seule nouvelle tentative sur échec temporaire ; tests de mutations ciblées et vérification du quiz bilingue. Le glossaire compte désormais 577 termes, README et preuve de roadmap alignés.
- `npm run validate` réussi : 77 fichiers et 472 tests, audits, build et 251 pages pré-rendues ; E2E JavaScript/routage 22 scénarios dont 21 réussis et une fluctuation mobile du rendu DOM hors module async, retest isolé réussi (2/2). Le scénario API lab vérifie sur desktop/mobile que la solution passe et qu'un retry incorrect échoue. Ce lot n'est ni commité ni déployé ; aucun test utilisateur réel n'a été mené.
- Une seconde exécution sous charge a déplacé le défaut intermittent à une autre leçon DOM mobile : les tests passaient mais l'aperçu montrait encore le starter. `LessonWorkspace` synchronise désormais l'aperçu sur l'instantané CodeMirror dès le lancement des tests, avant l'attente asynchrone ; les 22 E2E JavaScript/routage repassent ensemble et `npm run validate` repasse après ce correctif (77 fichiers, 472 tests, 251 pages). Cette exécution ne suffit pas à prouver que tout flake mobile a disparu.
- Quiz `js-hardening-production-quiz` repris sur la route existante : sept décisions distinctes sur retour de focus après Escape, saisie en texte et délégation, stockage indisponible, ordre d'ouverture, cible dynamique et diagnostic de trace. Cours, guides et explications sont rédigés en FR/EN ; tests unitaires vérifient chaque bonne réponse et un distracteur plausible, seuil de réussite 6/7, et E2E du quiz réussis sur desktop/mobile en FR/EN (4/4).
- `npm run validate` réussi après cette reprise locale : 78 fichiers de tests, 475 tests, audits, build et 251 pages pré-rendues ; glossaire 580 termes aligné avec README et roadmap. Les deux exercices DOM, la trace et le lab final conservent des contrôles de présence à traiter séparément. Aucun commit ni déploiement de ce nouveau lot.

### 2026-11-24 — contrôles comportementaux, exploitation et performance

- Les deux exercices DOM production et le lab final refusent maintenant le seul HTML ou les mots-clés sans interaction : iframe isolée recréée pour chaque scénario, réponses bornées et associées à la bonne fenêtre, validation du focus, des actions déléguées, de la saisie HTML comme texte, d'une action/ID inconnu et de plusieurs tâches. Les starters/solutions FR/EN et mutations négatives sont exécutés en tests unitaires ; le lab dispose d'un aperçu JavaScript cohérent et fonctionne au clic/Enter dans le sandbox sans accès au stockage.
- Le quiz DOM production vérifie sept décisions distinctes en FR/EN ; la trace de debug conserve les résultats clonés, les erreurs et les marques de temps au lieu d'un simple inventaire syntaxique. Les sept leçons de formulaires DOM possèdent désormais une preuve d'effet visible ; une suite E2E complète avait mis au jour le faux positif mobile « tests verts, aperçu inchangé », maintenant refusé par la validation et couvert par un cas négatif.
- `npm run validate` réussi sur 82 fichiers/487 tests avant l'optimisation du catalogue : audits, build et 251 pages ; nouvelle suite E2E complète après mise à jour des dépendances : 229 réussites, 45 ignorés intentionnellement, aucun échec ; API 31/31, accessibilité automatisée 40/40, smoke local 23 routes/12 endpoints. Les contrôles n'attestent ni la qualité des 900 leçons ni une session humaine.
- `npm audit` initial : 26 avis dont 3 critiques ; arbre de production : 7 dont 1 critique. `npm audit fix` sans mise à jour majeure du manifeste a corrigé les dépendances transitoires ; audits complets et production désormais à zéro, `npm ci --dry-run --ignore-scripts` valide le lockfile. Réexécution de `npm run validate` après correctif : 82 fichiers/487 tests et build réussis ; suite E2E complète 229/229 après changement du lockfile.
- Catalogue invité : la liste publique déjà intégrée n'attend plus une requête API redondante ; le compte connecté conserve le rafraîchissement serveur (E2E desktop/mobile des deux états). Trois passages Lighthouse locaux avant correction situaient `/catalog` vers perf 77 et LCP 6,17 s ; après correction, perf 93 et LCP ~3,07 s, CLS 0 ; seuil de non-régression local fixé à perf ≥85 et LCP ≤4 s. Les chiffres Lighthouse sont simulés, non des mesures d'appareils réels.
- Vérification P4 en lecture seule : aucune erreur runtime Vercel sur 24 h ; la migration distante `deny_direct_table_access` figure dans l'historique Supabase. Advisors sécurité : protection des mots de passe divulgués indisponible sur le plan Free ; performance : trois index jamais utilisés, sans preuve suffisante pour les supprimer ; santé : aucun avis. Aucun réglage Supabase distant n'a été modifié.
- P5 : protocole étendu au premier quiz et à la reprise lors d'une deuxième visite ; aucune personne n'a été recrutée ni testée. Aucun des changements locaux de ce journal n'est encore commité ou déployé ; travaux Reels et Supabase préexistants préservés.

### 2026-11-29 — préparation de la release majeure autorisée

- Audit visuel après hydratation sur accueil, catalogue, inscription et leçons Workstation/HTML en mobile et desktop : le test de capture attend désormais la vraie page au lieu de photographier le chargement. Le polish partagé ajuste hiérarchie des titres, sélection, décalage des ancres sous le header, contours focus, boutons/surfaces et état clavier des cartes catalogue. Les quatre étapes Workstation ne sont plus tronquées à 390 px. Un bouton éditorial « Créer » visible en développement pour un invité a été masqué ; les capacités serveur restent inchangées.
- Catalogue invité sans appel `/api/catalog`, mais compte connecté toujours synchronisé : quatre E2E desktop/mobile réussis. Lighthouse local après build final : accueil perf 98/LCP 2,26 s, catalogue perf 93/LCP 3,06 s, à propos perf 98/LCP 2,26 s ; accessibilité, bonnes pratiques et SEO à 100 pour ces trois pages. Les résultats simulés ne représentent pas des mesures terrain.
- Contrôles après polish et mise à jour du lockfile : `npm run validate` réussi (82 fichiers, 488 tests, 251 pages), `npm run test:a11y` 40/40, smoke local 23 routes/12 endpoints, `npm audit` zéro vulnérabilité. Le périmètre de cette release doit rester limité au produit et à son lockfile, en excluant les Reels et les changements Supabase préexistants.

### 2026-12-03 — avis de sécurité npm réapparus

- Les avis récents empêchaient le job `quality` des PR ouvertes : `npm audit fix` compatible a corrigé `cross-spawn` et `terser`, mais Remotion conservait `ws@8.21.0` sous la version corrigée de `GHSA-37g9-w4hg-h9qr`. Un override limité à `@remotion/renderer` installe `ws@8.23.1` sans rétrograder Remotion 4 ; `npm ls ws` confirme le graphe.
- `npm audit --audit-level=high` et `npm audit --omit=dev --audit-level=high` : zéro vulnérabilité ; `npm ci --dry-run --ignore-scripts` réussi ; `npm run validate` : 83 fichiers/489 tests, audits, build et pré-rendu de 251 pages réussis. Les scripts Reels parallèles du manifeste et les fichiers médias ne font pas partie du correctif indexé.
- L'absence de vulnérabilité publiée dans le registre npm ne prouve pas l'absence de tout risque ; suivre la CI après publication de la PR et actualiser les autres branches ensuite.

### 2026-12-03 — livraison des correctifs du brief

- PR #56 (dépendances), #50 (footer date/SHA depuis le build Vercel), #52 (origine des messages de l'aperçu), #55 (premières leçons HTML/CSS) et #53 (SEO et liens publics) fusionnées après mise à jour des branches et passage de leurs CI : audits npm, validation, suite E2E, Lighthouse et migrations. Le job Supabase E2E a été ignoré par la configuration CI, pas compté comme réussite.
- Dernier déploiement `dpl_HunD4XQ6jRq9Mije4vKg4UixFWne` READY sur `pulsateach.com`, commit `79922a7b30c2e8f9ceb47a0af41c33e2a5afc7de`, aucun alias en erreur. `npm run smoke:production` : sept routes publiques et 28 leçons représentatives sur 14 parcours, à 375 px et 1440 px ; contrôles API/CORS inclus.
- Footer observé sur le domaine de production à 375/1440 px : « 3 décembre 2026 à 17:50 » (Paris), horodatage de build `2026-12-03T16:50:09.016Z` et lien vers le SHA exact du déploiement. Ce temps décrit le build Vercel et non l'instant précis d'affectation de l'alias ; les séances avec de vrais apprenants et vérifications manuelles du brief restent à mener.

### 2026-12-04 — P1 : module JavaScript Fonctions

- Audit des cinq étapes publiques `js-functions` : `makeBadge('Maya', 120)` acceptait une chaîne fixe, `getLevel` et le mini-projet de score ne vérifiaient pas leurs seuils exacts, et le quiz répétait des réponses génériques. Les routes et IDs restent stables.
- Trois exercices et mini-projet vérifient désormais plusieurs entrées, les changements d'argument, 99/100 et 499/500, ainsi que 49/50 et la valeur par défaut ; le cours, les starters, solutions de salutation et indices sont spécifiques en FR/EN. Le quiz pose six décisions distinctes avec distracteurs et explications bilingues.
- Preuves : 6 mutations plausibles refusées (réponse codée en dur, seuils décalés, retour figé, défaut absent), solutions et starters exécutés dans les deux langues ; 4 E2E Chromium desktop/mobile sur échec puis correction ; `npm run validate` après correction (86 fichiers/498 tests, audits, build et 251 pages pré-rendues). Aucun test humain ni déploiement revendiqué pour ce lot.
- Livraison ultérieure : PR #70 fusionnée après CI verte (validation, E2E complète, Lighthouse, migrations) ; déploiement `dpl_93KJu7YE119gbABNXPZeTuetQ5vM` READY sur `pulsateach.com`, commit `3fe95b6`. En production, la réponse `makeBadge` figée est refusée et la fonction correcte passe 6/6 à 375/1440 px ; smoke complet 7 routes/28 leçons à ces largeurs.

### 2026-12-04 — P1 : module JavaScript Tableaux

- Les sorties fixes `htmlCourses`, `titles` et `passed`, ainsi que le mini-projet qui ne filtrait rien, pouvaient réussir avec un cas unique. Les trois exercices conservent leurs IDs mais exposent désormais des fonctions appelées avec des données de plusieurs ordres et tailles ; le projet sélectionne les valeurs strictement positives avant de les doubler, sans mutation. Consignes, starters, indices et retours sont alignés en FR/EN.
- Le quiz générique est remplacé par six décisions sur filter, map, ordre, liste vide, composition et codage en dur, avec distracteurs et explications bilingues. Solutions et starters exécutés dans les deux langues ; six mutations plausibles sont refusées. Tests navigateur : 4 scénarios Chromium desktop/mobile échec puis correction ; `npm run validate` : 87 fichiers/501 tests, audits, build et 251 pages. Ni test humain ni livraison de ce nouveau lot encore revendiqués.

### 2026-12-06 — accueil : revue visuelle demandée

- Captures de la production avant correction à 375/768/1440 px : hero et parcours peu contrastés sur fond beige continu, espace vide important sur desktop, maquette de code sans résultat visible, étapes de méthode visuellement répétitives. Le fonctionnement des CTA et les comptes de parcours étaient déjà corrects.
- Refonte ciblée locale : hero plus lisible et contrasté, consigne + code + résultat dans l'exemple illustré (sans revendiquer des tests exécutés fictifs), cartes de parcours distinctes, méthode en bande sombre, CTA final clair. Les liens de démarrage et le périmètre des formations restent ceux du catalogue public. Captures relues à 320/375/768/1440 px après rendu ; aucun débordement horizontal constaté.
- L'estimation courante (~60 % ±10) reste une appréciation de maturité, non une métrique prouvée. Contrôles locaux : E2E accueil FR/EN + 4 largeurs sur desktop/mobile (4 réussis), 40 scans d'accessibilité automatisés, `npm run validate` (87 fichiers/501 tests, 251 pages), audit éditorial et Lighthouse local simulé sur accueil (performance 98, accessibilité/bonnes pratiques/SEO 100, LCP 2,26 s, CLS 0). Le budget CSS reste vert avec un avertissement de marge réduite (5,6 kB). Revue esthétique humaine, tests utilisateurs et livraison de ce lot restent à faire.
- Retour utilisateur sur l'aperçu PR #72 : la section « méthode » vert sombre dénote trop ; ce retour visuel est une preuve négative réelle, non remplaçable par Lighthouse. Sur la même branche, la section et l'exemple d'atelier passent à une famille indigo/bleu nuit, avec accents de chiffres lavande. Captures relues à 375 et 1440 px ; test navigateur ajouté pour refuser une surface de méthode à dominante verte. Après correction : E2E accueil 4/4, accessibilité automatisée 40/40 et `npm run validate` 87 fichiers/501 tests réussis. Une tentative de lancer deux suites Playwright en parallèle s'est heurtée au cache Vite Windows (`EPERM`) ; leur relance séquentielle a réussi. La fusion reste soumise à une CI renouvelée et au contrôle de production.
- PR #72 fusionnée après CI verte (audit npm, validation, E2E, Lighthouse, migrations) ; déploiement `dpl_AH8aWixMkXc6aqU3SdVrwz6ggApS` READY sur `pulsateach.com`, commit `901a48c`. Vérification du bandeau en production : `rgb(32,35,61)`, aperçu atelier et lien du footer vers le commit exact à 375/1440 px ; `npm run smoke:production` : 7 routes et 28 leçons représentatives sur 14 parcours, aux deux largeurs. Ce résultat technique ne vaut pas avis esthétique positif de l'utilisateur sur le bleu nuit.

### 2026-12-06 — P1 : conditions et ticket JavaScript

- Dans `js-basics`, le contrôle `canStart(13)` / `canStart(12)` acceptait une fonction limitée au seul âge 13 ; le ticket affichait un total unique sans appliquer la condition promise. L'ID public des leçons reste stable. Les tests exécutent maintenant plusieurs âges, ainsi que plusieurs prix et quantités de part et d'autre du seuil de 20. Consignes, starters, retours et indices ciblés sont bilingues ; cinq mutations plausibles (égalité unique, bornes décalées, total fixe ou faux, seuil exclu) sont refusées.
- Le quiz générique est remplacé par six décisions sur seuil, calcul, interpolation, console et codage en dur, avec explications et distracteurs FR/EN. Preuves locales : unitaires sur deux langues, starters en échec utile, quatre E2E Chromium desktop/mobile sur échec puis correction ; `npm run validate` réussi (88 fichiers/504 tests, audits, build et 251 pages pré-rendues). Ce lot ne clôt pas les exercices variables/chaînes/logs, n'a pas été testé par des apprenants et n'est pas encore livré.
- Livraison ultérieure : PR #73 fusionnée après CI verte (audit npm, validation, E2E complète, Lighthouse, migrations) ; déploiement `dpl_AkfW66QC3b5GSB24DdC2ugSKaVwi` READY sur `pulsateach.com`, commit `1eaa739`. Sur mobile/desktop en production, une condition limitée à 13 ans et un seuil de ticket excluant 20 sont refusés ; les solutions passent 5/5 et 3/3. `npm run smoke:production` : 7 routes et 28 leçons à 375/1440 px. Aucun test apprenant revendiqué.

### 2026-12-06 — P1 : chaînes, variables et signaux console des bases JS

- Les sorties fixes « Maya 120 » et la solution console uniquement française étaient possibles dans les autres exercices `js-basics`. Le formatage du message accepte maintenant plusieurs couples nom/XP dans les deux langues, le calcul `price * quantity` vérifie la cohérence des valeurs nominales, et les consignes, starters, solutions, retours et indices sont localisés. La vérification console impose un avertissement visible au bon niveau ; les audits de contenu utilisent dorénavant la valeur `consoleIncludes` de la langue évaluée au lieu d'exiger simultanément les textes FR/EN.
- Tests unitaires : starters en échec utile, solutions FR/EN, faux noms/XP, mauvaise opération et avertissement envoyé dans `log` au lieu de `warn` ; E2E Chromium desktop/mobile sur échec puis correction (4 réussis), dont solution anglaise du template. `npm run validate` : 89 fichiers/506 tests, audits et 251 pages réussis. Le contrôle de multiplication reste lié au jeu d'entrées de cette leçon et ne prouve pas une généralisation à tout prix/quantité ; cette limite ne doit pas être confondue avec une maîtrise observée chez les apprenants. Lot encore non livré.
- Livraison ultérieure : PR #74 fusionnée après CI verte (audit npm, validation, E2E complète, Lighthouse, migrations) ; déploiement `dpl_GEhb3R2VF4RMvuQb7Vnjqi6tNkTk` READY sur `pulsateach.com`, commit `91f5406`. En production, valeurs d'XP figées et avertissement loggé comme info sont refusés ; les solutions passent 6/6 et 2/2 à 375/1440 px. `npm run smoke:production` : 7 routes et 28 leçons à ces largeurs.

### 2026-12-06 — continuité visuelle du catalogue

- Captures de la production avant correction à 375/1440 px : liste de trois formations noyée dans une grande surface blanche sans hiérarchie. Les mêmes cartes pastel et espacements que sur l'accueil remplacent cette liste, sans modifier la recherche, les destinations de programme ni la synchronisation du connecté. L'en-tête acquiert une surface claire ; la recherche ne se rétrécit plus à environ 110 px au breakpoint 768 px.
- Captures locales relues à 375/768/1440 px, aucun débordement ; 8 E2E catalogue (recherche, résultat vide, anglais, invité, connecté) et 2 contrôles d'accessibilité ciblés passent. `npm run validate` : 89 fichiers/506 tests, audits et build de 251 pages ; Lighthouse local simulé `/catalog` : performance 93, accessibilité/bonnes pratiques/SEO 100, LCP 3,07 s, CLS 0. Budget CSS vert mais marge réduite (5,4 kB). Livrable de ce lot encore local ; aucune validation utilisateur réelle n'est revendiquée.
- Vérification séparée des alertes GitHub : les 43 alertes encore ouvertes proviennent toutes de `Pillow==12.3.0` dans le bot Python Instagram, pas du graphe npm du site. La PR Dependabot #49 propose 13.0.0, à éprouver avec les dépendances du bot avant fusion ; cela ne justifie pas de revendiquer une sécurité à 100 %.
- PR #75 fusionnée après CI verte (audit npm, validation, E2E complète, Lighthouse, migrations) ; déploiement `dpl_7GvTQhbZvzLesu7VYGbm16GN5zka` READY sur `pulsateach.com`, commit `fbde437`. Contrôle de production à 375/768/1440 px : trois cartes différenciées, recherche de 343/288/288 px, filtrage HTML et destination `/formations/html` corrects ; `npm run smoke:production` : 7 routes et 28 leçons représentatives sur 14 parcours à 375/1440 px.

### 2026-12-07 — rapport d'évidence remis à niveau

- `docs/QUALITY_EVIDENCE.md` ne doit plus annoncer la release de novembre comme future : le rapport décrit maintenant explicitement l'inventaire (900 leçons), les 506 tests et autres preuves automatisées du lot courant, la revue limitée des contenus HTML/CSS/JavaScript, la correction visuelle issue du retour utilisateur, la production #75 et les séances humaines encore absentes.
- Les 43 alertes Pillow du bot Python restent ouvertes, hors graphe npm du site ; aucune fermeture ou compatibilité avec instagrapi n'est présumée. Le 7 décembre, une 44e alerte faible `minimatch` est apparue dans le lockfile npm ; la PR Dependabot #76 a été revue (uniquement le paquet de développement 11.0.9 → 11.0.10), ses contrôles CI ont réussi puis elle a été fusionnée. L'estimation de maturité ~60 % ±10 reste subjective et ne s'améliore pas mécaniquement avec une nouvelle carte ou un compteur de tests ; aucune réussite d'apprenant n'est inférée de ce rapport.

### 2026-12-07 — compatibilité des dépendances du bot Instagram

- La PR Dependabot #49 (Pillow 13 seul) échoue à la résolution de dépendances : `instagrapi==2.18.18` impose `Pillow>=12.2.0,<13`. La PR #68 propose `instagrapi==3.2.24` seul. Un environnement virtuel isolé sous le dossier temporaire permet d'installer les deux versions ensemble ; `pip check` réussit. Les huit méthodes `Client` appelées par le bot sont toujours exposées avec les paramètres utilisés.
- Mise à jour combinée de `instagrapi` et Pillow avec une CI Python 3.12 limitée au bot et trois tests hors ligne : contrat de connexion simulée, enveloppes photo/Reel/carrousel/story et échec d'upload. Aucune connexion, requête Instagram ni publication réelle. Les changements sur le bot ne justifient aucune nouvelle estimation de maturité du site.
- PR #78 fusionnée après CI site et Python verte ; PR #49 et #68 devenues redondantes fermées. GitHub affiche encore les 43 alertes Pillow immédiatement après la fusion ; vérifier la réanalyse Dependabot avant de les déclarer résolues. Le déploiement Vercel du site issu de cette modification ne constitue pas un test réel du bot Instagram.

### 2026-12-07 — annonces Discord des mises à jour du site

- Les déploiements GitHub observés sont créés par `vercel[bot]` avec environnement `Production` et un statut final `success`. Le workflow d'annonce s'abonne à cet événement, vérifie le commit de `main`, refuse les commits hors site et attend que le bundle réellement servi par `pulsateach.com` expose le SHA du déploiement. Seul le premier statut de succès par déploiement peut envoyer un message, sans mention automatique. Aucun déploiement Preview, job CI, mise à jour documentaire ou modification du bot Instagram ne doit déclencher une annonce.
- Plusieurs salons sont pris en charge au moyen d'un secret GitHub `DISCORD_DEPLOY_WEBHOOK_URLS` (un webhook Discord par ligne). La documentation `docs/DISCORD_RELEASE_NOTIFICATIONS.md` explique la configuration sans exposer de jeton. Quatre tests unitaires simulent les événements, les réponses GitHub, le bundle et les webhooks ; `publishedSha()` a relu avec succès le SHA de la production dans son bundle. `npm run validate` passe sur 90 fichiers/510 tests ; Lighthouse local simulé passe sur accueil/catalogue/à propos. La suite E2E complète locale sous forte charge a donné 264 réussites, 45 ignorées et trois échecs (deux validations mobiles et deux requêtes média interrompues dans un même audit public) ; l'audit public et la trace repassent en lot ciblé, la validation mobile restante repasse isolée mais échoue sous la charge simultanée de l'audit des 251 pages. Il faut investiguer cette fluctuation avant de présenter la suite entière comme verte.
- La CI GitHub de la PR #79 est bloquée avant création de jobs par une erreur `startup_failure` inattendue de GitHub Actions, également observée dans d'autres workflows Dependabot ; la relance reste en file d'attente. **Aucun message n'a encore été envoyé à Discord** et aucun salon n'est configuré dans les secrets GitHub connus. La livraison et l'essai réel restent conditionnés au retour de la CI et à la configuration par l'utilisateur.

### 2026-12-08 — annonces et devblog Discord

- Suite au retour utilisateur, préparation locale de deux cartes Discord sobres sans emoji : annonce synthétique et journal de développement alimenté par le corps du commit, avec lien vers la version. Si le corps est vide, le message renvoie au commit sans inventer d'explication. Les secrets GitHub `DISCORD_DEPLOY_WEBHOOK_URLS` et `DISCORD_DEVBLOG_WEBHOOK_URLS` sont présents ; leurs valeurs et destinations n'ont pas été lues.
- Tests simulés des deux destinations, des erreurs et de l'absence de mentions ; aucun message réel n'a encore été envoyé avec cette version. Après livraison, vérifier les deux salons sur une mise à jour éligible. Une panne après envoi partiel demande une vérification des salons avant relance afin d'éviter les doublons.
- Suite au test réel accepté par deux webhooks, l'utilisateur juge le rendu trop simple et souhaite éviter le corps du commit. Nouvelle version locale : carte structurée avec identité PulsaTeach, liens et périmètre ; résumé issu de la section adaptée de la PR fusionnée correspondant exactement au SHA, ou catégories de fichiers et lien si aucun résumé n'est disponible. Le test d'envoi présente un exemple clairement identifié. Cinq tests unitaires ciblés passent. `npm run validate` est bloqué par `tests/unit/htmlSeoModule.test.js` : l'asset suivi `public/assets/og-pulsateach-v2.png` était déjà supprimé dans le worktree à la reprise et n'a pas été restauré sans comprendre le changement. Aucune livraison ni nouveau message réel pour cette version.
- L'utilisateur confirme que cette suppression est volontaire : les cinq références HTML du curriculum et leurs assertions utilisent maintenant l'image sociale existante `cardx-v2.png`, déjà utilisée par le site ; la suppression initiale est préservée. `npm run validate` passe après adaptation : 90 fichiers/511 tests, audits et build de 251 pages. La nouvelle présentation Discord reste locale et un test réel est encore à effectuer après livraison.
