export const taskExample = `---
number: 69
title: Add a readme
columnId: in-progress
type: docs
epicId: null
releaseId: null
pr: null
---
Read the rohfa folder and try to create a readme accordingly`

export const fr = {
  lang: 'fr',
  siteTitle: 'Kanban pour agents de code Claude Code et Codex',
  siteDesc: 'Kanban gratuit pour Windows qui pilote tes agents Claude Code et Codex : une tâche = une PR que tu valides. Tes données restent en Markdown dans ton dépôt.',
  nav: { label: 'Principal', home: 'Accueil', docs: 'Documentation', faq: 'FAQ', roadmap: 'Roadmap', changelog: 'Changelog', download: 'Télécharger', switchTo: 'English', switchLabel: 'Read this page in English' },
  screenshots: {
    'hero-board': 'Le tableau Rohfa du projet « atelier-lumiere » : les tâches réparties en cinq colonnes, de À faire à Terminé.',
    'step-chat': 'Le chat de Rohfa qui propose une epic pour le projet « atelier-lumiere » et la découpe en tâches.',
    'step-run': 'Plusieurs agents lancés en parallèle par Rohfa, chacun dans son worktree et sa branche, sur le projet « atelier-lumiere ».',
    'step-review': 'Une tâche du projet « atelier-lumiere » en « À valider », avec sa PR et l’état de la CI.',
    'step-release': 'La console Release de Rohfa qui publie une version du projet « atelier-lumiere » et passe ses tâches en Terminé.',
  },
  hero: {
    eyebrow: 'Application Windows gratuite',
    eyebrowOpen: 'Application Windows gratuite et open source',
    title: 'Pilote tes agents de code sans perdre le contrôle.',
    lead: 'Lance des agents de code sur beaucoup de tâches et plusieurs dépôts. Une tâche = une PR : c’est toi qui valides, et les agents ne mergent jamais.',
    how: 'Comment ça marche',
    trust: { version: 'Version {version}', date: 'publiée le {date}', count: '{count} versions publiées depuis {since}', free: 'Gratuit', platform: 'Windows' },
  },
  proof: {
    label: 'Nos engagements',
    items: [
      { icon: 'merge', text: 'Les agents ne mergent jamais : c’est toi qui valides chaque PR.' },
      { icon: 'files', text: 'Tes données restent des fichiers dans ton dépôt.' },
      { icon: 'shield', text: 'Sans compte et sans télémétrie.' },
      { icon: 'refresh', text: 'Mis à jour en continu.', link: 'Voir le changelog' },
    ],
  },
  features: {
    title: 'Ce que fait Rohfa',
    items: [
      { title: 'File « À suivre »', text: 'Enchaîne des tâches de ton choix dans la section « À suivre ». Tu la modifies pendant qu’elle tourne, et tu peux la mettre en pause puis la reprendre.' },
      { title: 'CI visible, « Corriger la CI »', text: 'L’état de la CI s’affiche sur la carte et dans le volet de la tâche, avec la cause d’un échec. « Corriger la CI » reprend la session de l’agent, et un mode automatique par projet le fait à ta place.' },
      { title: 'Chat, pièces jointes, Claude Code ou Codex', text: 'Discute avec l’agent dans le dossier du projet : mode, outils, modèle, effort. Joins des fichiers avec « + » ou par glisser-déposer (texte et code, images, PDF), et choisis Claude Code ou Codex.' },
      { title: 'Des notes qui deviennent des epics', text: 'Un éditeur riche avec sauvegarde automatique, stocké en Markdown. Une note peut devenir une epic.' },
      { title: 'Releases', text: 'La console Release lance le workflow du projet. Sans script de release, la release intégrée propose une version d’après les Conventional Commits, pousse le tag et passe les tâches livrées en Terminé.' },
      { title: 'Plusieurs projets, coût en tokens visible', text: 'Garde plusieurs projets ouverts en même temps. La consommation de tokens et le coût s’affichent par tour de chat et par job.' },
    ],
  },
  visuals: {
    queue: { title: 'À suivre', next: 'Suivante', items: ['Filtrer le tableau par epic', 'Corriger le tri des tâches', 'Documenter le format des notes', 'Ajouter un README'] },
    ci: { pr: 'Filtrer le tableau par epic', checks: [['build', true], ['lint', true], ['tests', false]], fix: 'Corriger la CI' },
    chat: { message: 'Voici la maquette de l’écran d’accueil.', file: 'maquette-accueil.pdf', agents: ['Claude Code', 'Codex'] },
    notes: { noteLabel: 'Note', note: 'Idée : filtrer par epic', epicLabel: 'Epic', epic: 'Filtrer le tableau par epic', tasks: ['Ajouter le sélecteur d’epic', 'Filtrer les cartes', 'Mémoriser le choix'] },
    release: { title: 'Release', version: 'v0.62.0', steps: ['Version proposée', 'Tag poussé', 'Release publiée'], done: '3 tâches terminées' },
    projects: { tabs: ['atelier-lumiere', 'api-devis', 'site-vitrine'], tokens: '48 200 tokens', cost: '0,42 $' },
  },
  files: {
    title: 'Des fichiers, pas une base de données',
    lead: 'Un projet est un dossier sur disque. Tout ce que gère Rohfa vit dans `.rohfa/`, en Markdown avec frontmatter YAML ou en JSON. Ton agent IA, ton éditeur ou n’importe quel script peut donc lire et modifier les tâches directement, et, si tu commites ce dossier, Git en garde l’historique.',
    docs: 'Voir le format de chaque fichier',
  },
  board: {
    label: 'Illustration : à gauche, un tableau de cinq colonnes (À faire, En cours, À valider, Validée, Terminé) dont une carte est travaillée par un agent ; à droite, le fichier Markdown de cette tâche.',
    columns: ['À faire', 'En cours', 'À valider', 'Validée', 'Terminé'],
    running: 'Agent en cours',
  },
  steps: {
    title: 'Comment ça marche',
    lead: 'Du premier message de chat à la version publiée : chaque tâche devient une PR que tu relis avant tout merge.',
    items: [
      { status: 'À faire', title: 'Le chat découpe ton idée en tâches', text: 'Tu décris ce que tu veux dans le chat. L’agent propose une epic et la découpe en tâches.' },
      { status: 'En cours', title: 'Run lance un agent par tâche', text: 'Chaque Run démarre un agent dans un worktree et une branche dédiés à la tâche. Tu peux en lancer plusieurs en parallèle.' },
      { status: 'À valider', title: 'Tu relis la PR et tu valides', text: 'La PR arrive en « À valider », avec l’état de la CI. Tu relis, puis tu valides : les agents ne mergent jamais.' },
      { status: 'Terminé', title: 'La release publie la version', text: 'La release intégrée propose une version, pousse le tag et passe les tâches livrées en Terminé.' },
    ],
  },
  trust: {
    title: 'Pourquoi lui faire confiance',
    lead: 'Tu confies un dépôt et un token GitHub à une application de bureau : voici ce qu’elle fait de tes données, ce qu’elle envoie sur le réseau, et ce qui la garde en laisse.',
    data: { title: 'Des données locales', text: 'Tout reste dans `.rohfa/`, en Markdown et en JSON, dans ton dépôt. Pas de compte, pas de base de données.' },
    network: { title: 'Pas de télémétrie', text: 'Rohfa n’appelle le réseau que pour l’agent IA, pour git et gh, et pour vérifier les mises à jour sur ce dépôt de releases.' },
    guards: {
      title: 'Des garde-fous',
      items: [
        'Ton token GitHub est chiffré par le système (Windows) et ne figure jamais dans un fichier, dans l’environnement ni dans le prompt d’un agent.',
        'Le serveur MCP qui sert tes agents n’écoute qu’en local, sur ta machine.',
        'Un script partagé par un projet est confirmé par toi avant son premier lancement, puis à chaque changement.',
        'La fenêtre de l’application est sandboxée.',
        'Un agent ne peut faire que ce que tes permissions l’autorisent : choisis-les. Rohfa ne l’isole pas pour autant.',
      ],
    },
    security: 'Lire le modèle de menace complet',
    source: 'Voir le code source',
    installer: {
      title: 'Un installeur non signé',
      text: 'L’installeur n’est pas signé avec un certificat de code, qui coûte de l’argent : Windows SmartScreen le traite donc comme un éditeur inconnu et affiche « Windows a protégé votre PC ». C’est normal. Pour continuer :',
      steps: ['Informations complémentaires', 'Exécuter quand même'],
      faq: 'Voir la réponse de la FAQ',
    },
    author: {
      title: 'Un mot de l’auteur',
      text: 'Rohfa est d’abord mon outil de tous les jours. Je l’ai conçu pour les développeurs qui travaillent avec des agents de code, et je le fais évoluer avec ce que j’y vis.',
      signature: 'Thykimik',
    },
  },
  requirements: {
    title: 'Prérequis',
    items: [
      ['Windows', 'Seul Windows est packagé pour l’instant.'],
      ['Un agent de code', 'Un agent de code en ligne de commande, Claude Code ou Codex, pour le chat et les agents. Rohfa te propose de l’installer au premier lancement.'],
      ['git et gh', 'Git et la CLI GitHub servent à détecter les PR, valider les tâches et publier les releases. L’installeur de Rohfa les installe s’ils manquent.'],
    ],
  },
  cta: { title: 'Essaie Rohfa', text: 'Installe-le, ouvre un dossier de projet, et crée ta première tâche.' },
  footer: { label: 'Pied de page', releases: 'Releases GitHub', version: 'Version actuelle', source: 'Code source', madeBy: 'Fait par' },
  docs: {
    title: 'Documentation',
    lead: 'L’essentiel pour installer Rohfa et comprendre comment il range tes données.',
    toc: 'Sur cette page',
    sections: [
      {
        id: 'installation',
        title: 'Installation',
        html: `<p>Télécharge l’installeur <code>Rohfa-Setup.exe</code> depuis la <a href="{HOME}">page d’accueil</a>, puis lance-le. L’installation se fait pour l’utilisateur courant et tu peux choisir le dossier.</p>
<p>Avant le premier lancement, vérifie que <code>claude</code>, <code>git</code> et <code>gh</code> sont disponibles dans un terminal, et que <code>gh auth status</code> indique que tu es connecté.</p>
<p>Windows peut afficher un avertissement au premier lancement : voir la <a href="{FAQ}#smartscreen">FAQ</a>.</p>`,
      },
      {
        id: 'mises-a-jour',
        title: 'Mises à jour',
        html: `<p>L’application installée vérifie elle-même si une nouvelle version est disponible et la télécharge. Aucun compte n’est nécessaire.</p>`,
      },
      {
        id: 'premier-projet',
        title: 'Ouvrir un projet',
        html: `<p>Choisis un dossier : ce peut être un dépôt de code existant. Rohfa crée un sous-dossier <code>.rohfa/</code> et n’écrit rien d’autre dans le projet. Tu peux ouvrir plusieurs projets à la fois, ils sont restaurés au démarrage.</p>`,
      },
      {
        id: 'donnees',
        title: 'Format des données',
        html: `<pre><code>&lt;projet&gt;/
  .rohfa/board.json            colonnes + compteur de numéros de tâche
  .rohfa/project.json          options du projet (éditeur, script de release, permissions des agents…)
  .rohfa/tasks/&lt;uuid&gt;.md       une tâche : frontmatter + description en Markdown
  .rohfa/epics/&lt;uuid&gt;.md       une epic
  .rohfa/releases/&lt;uuid&gt;.md    une release (jalon manuel, pas une version semver)
  .rohfa/notes/&lt;uuid&gt;.md       une note
  .rohfa/chats/&lt;uuid&gt;.json     une conversation avec l’agent</code></pre>
<p>Il n’y a pas d’index : Rohfa relit les dossiers à chaque chargement. Un fichier de tâche créé hors de l’app s’écrit <strong>sans</strong> <code>number</code> : Rohfa le numérote au prochain chargement.</p>`,
      },
      {
        id: 'cycle-tache',
        title: 'Cycle de vie d’une tâche',
        html: `<p>Une tâche passe par <strong>À faire</strong>, <strong>En cours</strong> (un agent travaille), <strong>À valider</strong> (une PR est détectée), <strong>Validée</strong> (tu as relu et validé), puis <strong>Terminé</strong> quand la release qui contient son commit est publiée. Les tâches En cours, Validée et Terminé sont verrouillées dans l’interface : éditeur en lecture seule, cartes non déplaçables, suppression masquée.</p>
<p>Si une tâche reste En cours sans agent actif, tu peux la relancer ou la remettre à faire.</p>`,
      },
      {
        id: 'release',
        title: 'Publier une version',
        html: `<p>La console Release de Rohfa lance le workflow GitHub Actions de ton projet (« Nouvelle release »), en suit les étapes, puis « Publier » rend la release publique. Le contrat entre Rohfa et le script de release de ton projet est décrit dans le dépôt de l’application.</p>`,
      },
    ],
  },
  faq: {
    title: 'Questions fréquentes',
    description: 'Les réponses sur Rohfa : l’avertissement SmartScreen, macOS et Linux, l’agent IA nécessaire, l’emplacement de tes données, git et la CLI GitHub.',
    items: [
      { id: 'smartscreen', q: 'Windows affiche « Windows a protégé votre PC ». Que faire ?', a: '<p>L’installeur de Rohfa n’est pas encore signé avec un certificat de code, donc Windows SmartScreen le traite comme un éditeur inconnu. Clique sur <strong>Informations complémentaires</strong>, puis sur <strong>Exécuter quand même</strong>.</p><p>Si Windows bloque Rohfa sans proposer « Exécuter quand même », c’est probablement <strong>Smart App Control</strong> : il bloque toute application non signée dont il ne connaît pas la réputation, et Microsoft indique qu’il n’existe aucun moyen de l’ignorer pour une seule application. Ton choix : désactiver Smart App Control (Sécurité Windows, Contrôle des applications et du navigateur, Paramètres de Smart App Control), ou attendre que Rohfa soit signé. Microsoft précise que les mises à jour récentes de Windows permettent de le réactiver sans réinstaller Windows ; sur une version plus ancienne, la désactivation peut être définitive. À toi de juger si tu veux baisser cette protection : Rohfa ne te le demande pas.</p>' },
      { id: 'plateformes', q: 'Rohfa existe-t-il sur macOS et Linux ?', a: '<p>Pas encore. Seul Windows est packagé et publié pour l’instant.</p>' },
      { id: 'agent-ia', q: 'Ai-je besoin d’un agent IA ?', a: '<p>Oui pour le chat et les agents : il faut un agent de code en ligne de commande. Rohfa fonctionne avec Claude Code (la commande <code>claude</code>) ou Codex (la commande <code>codex</code>), dans le PATH ; il peut les installer pour toi au premier lancement. Le tableau, les notes et les releases fonctionnent sans. Les appels passent par ton installation et ton compte ; Rohfa affiche les tokens et le coût de chaque tour et de chaque job.</p>' },
      { id: 'donnees', q: 'Où sont stockées mes données ?', a: '<p>Dans le dossier de ton projet, sous <code>.rohfa/</code>, en fichiers Markdown et JSON. Rohfa n’a pas de base de données ni de compte en ligne. Tu peux commiter ce dossier avec ton code, ou l’ajouter à ton <code>.gitignore</code>.</p>' },
      { id: 'edition', q: 'Puis-je modifier les tâches sans passer par Rohfa ?', a: '<p>Oui, c’est voulu. Un éditeur, un script ou un agent IA peuvent lire et écrire les fichiers. Rohfa relit les dossiers à chaque chargement.</p>' },
      { id: 'git', q: 'Pourquoi git et la CLI GitHub ?', a: '<p>Pour détecter les PR ouvertes par les agents, valider les tâches et lancer les releases. Le workflow d’une tâche repose sur un worktree et une PR par tâche.</p>' },
      { id: 'sources', q: 'Où est le code source ?', a: '<p>Le code source de Rohfa n’est pas public : l’application est distribuée sous forme d’installeur Windows.</p>' },
    ],
  },
  changelog: {
    title: 'Changelog',
    lead: 'L’historique des versions de Rohfa, généré à partir des commits de l’application.',
    empty: 'La liste des versions n’a pas pu être chargée pendant la construction du site.',
    download: 'Télécharger',
    pagesLabel: 'Pages du changelog',
    newer: 'Versions plus récentes',
    older: 'Versions plus anciennes',
    pageOf: (n: number, total: number) => `Page ${n} sur ${total}`,
  },
  roadmap: {
    title: 'Roadmap',
    lead: 'Ce sur quoi Rohfa travaille, tiré du tableau de tâches de Rohfa lui-même. Il n’y a pas de dates : l’ordre peut changer.',
    groups: [
      {
        name: 'En cours',
        text: 'Du travail déjà démarré, qui arrivera dans une prochaine version.',
        tone: 'doing',
        items: [
          { title: 'Le chat crée et modifie tes tâches', text: 'Aujourd’hui, l’agent écrit les fichiers de tâches lui-même. Rohfa va lui fournir un outil dédié : les tâches créées ou modifiées depuis le chat apparaissent tout de suite sur le tableau, sans recharger le projet.' },
          { title: 'Un espace de travail isolé par tâche', text: 'Run crée un worktree git par tâche et lance l’agent dedans. Deux agents en parallèle, ou un agent et une release, ne se marchent plus dessus.' },
          { title: 'Des agents plus légers et réglables', text: 'Démarrage allégé des sessions autonomes, modèle et effort des agents réglables par projet, et type de la tâche déduit du titre de la PR.' },
        ],
      },
      {
        name: 'À l’étude',
        text: 'Des pistes sans engagement : elles dépendront de la place qu’elles prennent dans l’usage réel.',
        tone: 'todo',
        items: [
          { title: 'D’autres agents IA', text: 'Rohfa fonctionne aujourd’hui avec Claude Code et Codex. L’appel à l’agent est isolé derrière une interface (réglage agentProvider), ce qui ouvre la porte à d’autres outils de code en ligne de commande.' },
          { title: 'macOS et Linux', text: 'Seul Windows est publié aujourd’hui. Les autres plateformes demandent une chaîne de build dédiée, par exemple un Mac pour l’installeur macOS.' },
          { title: 'Installeur signé', text: 'Signer l’installeur Windows avec un certificat de code afficherait le nom de l’éditeur et laisserait la réputation s’accumuler d’une version à l’autre. Cela ne retire pas l’avertissement SmartScreen tout de suite : il disparaît quand la réputation est établie.' },
        ],
      },
    ],
  },
  notFound: { title: 'Page introuvable', text: 'Cette page n’existe pas, ou elle a changé d’adresse.', home: 'Retour à l’accueil' },
}
