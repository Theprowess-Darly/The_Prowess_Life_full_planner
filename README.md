# The Prowess Life • Édition locale 1.0

Foi. Discipline. Équilibre. Croissance.

## Ouvrir l’application sous Windows

1. Faites un clic droit sur le fichier ZIP et choisissez **Extraire tout**. Placez le dossier dans Documents.
2. Ouvrez le dossier extrait et double-cliquez sur **The-Prowess-Life.html** avec Edge ou Chrome. Vous pouvez aussi double-cliquer sur **Lancer.cmd** dans le même dossier. Ce raccourci ouvre le fichier dans votre navigateur par défaut.
3. Gardez ce fichier au même endroit. Utilisez toujours le même navigateur et le même profil, dans un seul onglet, hors navigation privée. Aucune installation, connexion Internet ou inscription n’est nécessaire.
4. Si le navigateur bloque les fichiers locaux ou le stockage, essayez Edge ou Chrome avec un profil personnel qui autorise IndexedDB. N’entrez pas de données importantes avant d’avoir testé un enregistrement puis fermé et rouvert la page.

Sur Mac ou Linux, ouvrez directement le HTML. Sur téléphone, l’interface s’adapte au petit écran, mais certaines applications de fichiers proposent uniquement un aperçu sans JavaScript. Dans ce cas, utilisez un hébergement HTTPS privé compatible. Les données de deux appareils restent indépendantes.

## Prendre ses repères

- Cliquez sur la roue dentée **Paramètres**. Indiquez votre prénom, vos horaires et vos catégories. Le bouton FR ou EN change la langue. La lune ou le soleil change le thème. Le troisième choix suit le système à l’ouverture.
- La première semaine contient des exemples, y compris des transactions fictives. Explorez-les puis choisissez **Effacer les exemples** avant de saisir vos vrais comptes. Tout exemple modifié ou coché devient personnel. Les habitudes et catégories de départ restent personnalisables. Des liens vers des objectifs d’exemple peuvent disparaître après suppression.
- **Commencer ma journée** guide la lecture, le choix des priorités, le programme puis cinq minutes de concentration. Le crayon modifie la pensée pour la date du jour. Les sept passages alternent chaque semaine (Louis Segond 1910 et King James Version). L’heure de référence est celle de Douala, UTC+1.
- **Ajouter** crée notamment une tâche avec son seul titre. Sur téléphone, touchez le signe +. Pour réserver une place dans les trois priorités, choisissez un rang libre dans la fiche. Pour changer une priorité déjà attribuée, libérez son rang en sélectionnant le tiret.
- Dans **Agenda**, une heure place la tâche dans le programme. Sans heure, elle reste dans la liste du jour. Les rendez-vous exigent une heure. La durée est indicative. Un appui sur le titre permet de modifier, reporter au lendemain ou supprimer. Dans **Plus d’options**, créez des sous-tâches ou répétez une nouvelle tâche sur sept jours ou quatre semaines. Chaque copie se modifie séparément.
- **Habitudes** permet de choisir les jours actifs, une routine et une version minimale. Touchez le nom pour modifier, la case pour valider. Une habitude sans jour actif reste accessible dans cet espace.
- **Focus** s’ouvre avec le bouton de lecture d’une priorité ou le minuteur. Sélectionnez une durée avant de démarrer. Changer la durée réinitialise le décompte. Le bouton 5 min de l’agenda démarre immédiatement. Le temps continue si vous quittez l’écran. Terminez la session puis cochez séparément la tâche si elle est accomplie. Aucune alarme en arrière-plan.
- **Journée difficile** simplifie l’accueil. Le premier rang occupé devient essentiel. Les rendez-vous et le repos restent visibles. Les versions minimales renseignées remplacent les intitulés. Revenez à la journée normale à tout moment. L’agenda conserve toutes les tâches.
- **Bilan** enregistre chaque réponse au fil de la saisie. Préparez les priorités de demain en bas de page. Changez la date pour relire une autre journée.
- **Objectifs** relie les horizons et compte les actions terminées. Dans **Agenda**, retrouvez aussi vos idées et fiches de contenu. Aucun réseau social n’est connecté.
- **Finances** calcule les revenus moins les dépenses du mois en FCFA, séparément pour chaque activité. Les transferts sont exclus du résultat. Le résultat mensuel ne représente pas le solde bancaire. Le CSV contient toutes les transactions.

## Sauvegarder et restaurer

Le navigateur enregistre vos données dans IndexedDB après validation des formulaires. **Le fichier HTML ne contient pas vos saisies.** L’effacement des données du navigateur, un autre profil, un changement de chemin ou d’adresse peuvent faire disparaître ou rendre inaccessible votre historique.

1. Ouvrez **Paramètres → Exporter JSON**. Cherchez le fichier Prowess daté dans Téléchargements.
2. Conservez régulièrement une copie dans un dossier protégé, surtout avant chaque mise à jour. Les sauvegardes sont lisibles en clair et peuvent inclure les éléments marqués supprimés. Ne les envoyez pas à un tiers. Protégez votre session Windows.
3. Sur la nouvelle version ou le nouvel appareil, ouvrez **Paramètres → Restaurer JSON**. Choisissez votre fichier et confirmez. Une copie des données courantes est proposée au téléchargement. Vérifiez votre sauvegarde avant de continuer. La restauration remplace les données, sans fusion.
4. Contrôlez une date connue. Gardez l’ancienne copie tant que cette vérification n’est pas terminée. Le CSV seul ne restaure pas le tableau de bord.

## Périmètre de cette édition

Cette version privilégie le parcours quotidien. Les fréquences libres en nombre de fois par semaine, rappels, séries récurrentes illimitées, réserve de tâches sans date, bibliothèque éditable de versets, indicateurs détaillés par domaine, regroupement éditorial, budgets, soldes par compte, épargne, dettes et graphiques restent à développer. Les bilans par période comptent les tâches terminées par date de planification, habitudes cochées et sessions enregistrées.

Aucun compte, abonnement, service de suivi, Supabase ou échange entre appareils. Il n’y a rien à configurer à ce stade. Aucun frais de service pour l’usage local. Toute personne ayant accès à votre profil peut ouvrir vos données.

## Annexe pour la maintenance

Les sources React, Vite et Tailwind sont dans le dossier source. Avec Node.js 24, exécuter npm ci puis npm run dev. Pour reconstruire, npm run build produit dist/index.html autonome. Pour le tester, lancer npx vite preview sur le port 4173, puis npm test dans un second terminal avec Chromium Playwright installé ou CHROMIUM pointant sur son exécutable. Les tests ont été exécutés sous Chromium Linux via HTTP local, avec simulation mobile. Le lanceur Windows et l’ouverture directe par fichier restent à vérifier sur machine réelle.

Pour héberger l’interface, placer uniquement le fichier HTML renommé index.html à la racine d’un hébergement statique HTTPS privé. Ne jamais publier les sauvegardes. Garder une adresse stable. L’hébergement peut être payant et ne synchronise aucune donnée.

storage.js isole le dépôt IndexedDB et la validation. model.js définit les données de départ et les dates. main.jsx contient les parcours. Chaque enregistrement possède un UUID et updatedAt en UTC. Le document porte version 1 et les suppressions personnelles utilisent deleted. Les validations de compatibilité ne remplacent pas une sauvegarde.

Après validation uniquement, une migration pourra lire un export v1, préserver les UUID, rattacher chaque ligne à son propriétaire, traiter les suppressions, résoudre les conflits et vérifier les totaux avant toute bascule. Prévoir alors règles d’accès par propriétaire et tests de restauration. Ne pas écraser la copie locale. Aucun code de connexion ou de synchronisation n’est présent.
