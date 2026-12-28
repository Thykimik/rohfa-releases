import type { Dict } from './index'

export const en: Dict = {
  lang: 'en',
  siteTitle: 'Kanban for Claude Code and Codex coding agents',
  siteDesc: 'Free Windows kanban that runs your Claude Code and Codex agents: one task = one PR you review. Your data stays as Markdown files in your repo.',
  nav: { label: 'Main', home: 'Home', docs: 'Docs', faq: 'FAQ', roadmap: 'Roadmap', changelog: 'Changelog', download: 'Download', switchTo: 'Français', switchLabel: 'Lire cette page en français' },
  screenshots: {
    'hero-board': 'The Rohfa board of the “atelier-lumiere” project: tasks spread over five columns, from To do to Done.',
    'step-chat': 'The Rohfa chat proposing an epic for the “atelier-lumiere” project and splitting it into tasks.',
    'step-run': 'Several agents launched in parallel by Rohfa, each in its own worktree and branch, on the “atelier-lumiere” project.',
    'step-review': 'A task of the “atelier-lumiere” project in “To review”, with its PR and CI status.',
    'step-release': 'The Rohfa Release console publishing a version of the “atelier-lumiere” project and moving its tasks to Done.',
  },
  hero: {
    eyebrow: 'Free Windows app',
    eyebrowOpen: 'Free and open source Windows app',
    title: 'Run your coding agents without losing control.',
    lead: 'Run coding agents on many tasks across several repositories. One task = one PR: you validate, and agents never merge.',
    how: 'How it works',
    trust: { version: 'Version {version}', date: 'released {date}', count: '{count} versions released since {since}', free: 'Free', platform: 'Windows' },
  },
  proof: {
    label: 'What you can count on',
    items: [
      { icon: 'merge', text: 'Agents never merge: you validate every PR.' },
      { icon: 'files', text: 'Your data stays as files in your repository.' },
      { icon: 'shield', text: 'No account, no telemetry.' },
      { icon: 'refresh', text: 'Updated continuously.', link: 'See the changelog' },
    ],
  },
  features: {
    title: 'What Rohfa does',
    items: [
      { title: '“Up next” queue', text: 'Chain tasks of your choice in the “Up next” section. Edit it while it runs, and pause and resume it whenever you want.' },
      { title: 'Visible CI, “Fix CI”', text: 'CI status shows on the card and in the task panel, with the cause of a failure. “Fix CI” resumes the agent’s session, and a per-project automatic mode does it for you.' },
      { title: 'Chat, attachments, Claude Code or Codex', text: 'Talk to the agent inside the project folder: mode, tools, model, effort. Attach files with “+” or by drag and drop (text and code, images, PDF), and pick Claude Code or Codex.' },
      { title: 'Notes that become epics', text: 'A rich editor with autosave, stored as Markdown. A note can become an epic.' },
      { title: 'Releases', text: 'The Release console runs the project’s workflow. Without a release script, the built-in release suggests a version from Conventional Commits, pushes the tag and moves the delivered tasks to Done.' },
      { title: 'Many projects, visible token cost', text: 'Keep several projects open at once. Token usage and cost show per chat turn and per job.' },
    ],
  },
  visuals: {
    queue: { title: 'Up next', next: 'Next', items: ['Filter the board by epic', 'Fix task sorting', 'Document the note format', 'Add a readme'] },
    ci: { pr: 'Filter the board by epic', checks: [['build', true], ['lint', true], ['tests', false]], fix: 'Fix CI' },
    chat: { message: 'Here is the home screen mockup.', file: 'home-mockup.pdf', agents: ['Claude Code', 'Codex'] },
    notes: { noteLabel: 'Note', note: 'Idea: filter by epic', epicLabel: 'Epic', epic: 'Filter the board by epic', tasks: ['Add the epic picker', 'Filter the cards', 'Remember the choice'] },
    release: { title: 'Release', version: 'v0.62.0', steps: ['Version proposed', 'Tag pushed', 'Release published'], done: '3 tasks done' },
    projects: { tabs: ['atelier-lumiere', 'api-devis', 'site-vitrine'], tokens: '48,200 tokens', cost: '$0.42' },
  },
  files: {
    title: 'Files, not a database',
    lead: 'A project is a folder on disk. Everything Rohfa manages lives in `.rohfa/`, as Markdown with YAML frontmatter or as JSON. Your AI agent, your editor or any script can read and edit tasks directly, and, if you commit that folder, Git keeps the history.',
    docs: 'See the format of every file',
  },
  board: {
    label: 'Illustration: on the left, a board of five columns (To do, In progress, To validate, Validated, Done) where an agent is working on one card; on the right, the Markdown file of that task.',
    columns: ['To do', 'In progress', 'To validate', 'Validated', 'Done'],
    running: 'Agent running',
  },
  steps: {
    title: 'How it works',
    lead: 'From the first chat message to the published version: every task becomes a PR you review before anything merges.',
    items: [
      { status: 'To do', title: 'The chat splits your idea into tasks', text: 'You describe what you want in the chat. The agent proposes an epic and splits it into tasks.' },
      { status: 'In progress', title: 'Run starts one agent per task', text: 'Each Run starts an agent in a worktree and a branch dedicated to the task. You can run several in parallel.' },
      { status: 'To validate', title: 'You review the PR and validate', text: 'The PR lands in “To validate”, with the CI status. You review it, then validate: agents never merge.' },
      { status: 'Done', title: 'The release publishes the version', text: 'The built-in release suggests a version, pushes the tag and moves the delivered tasks to Done.' },
    ],
  },
  trust: {
    title: 'Why trust it',
    lead: 'You are handing a repository and a GitHub token to a desktop app: here is what it does with your data, what it sends over the network, and what keeps it on a leash.',
    data: { title: 'Local data', text: 'Everything stays in `.rohfa/`, as Markdown and JSON, in your repository. No account, no database.' },
    network: { title: 'No telemetry', text: 'Rohfa only calls the network for the AI agent, for git and gh, and to check for updates on this releases repository.' },
    guards: {
      title: 'Safeguards',
      items: [
        'Your GitHub token is encrypted by the system (Windows) and never appears in a file, in the environment or in an agent prompt.',
        'The MCP server that serves your agents only listens locally, on your machine.',
        'A script shared by a project is confirmed by you before its first run, then again whenever it changes.',
        'The application window is sandboxed.',
        'An agent can only do what your permissions allow: choose them. Rohfa does not isolate it beyond that.',
      ],
    },
    security: 'Read the full threat model',
    source: 'See the source code',
    installer: {
      title: 'An unsigned installer',
      text: 'The installer is not signed with a code-signing certificate, which costs money: Windows SmartScreen therefore treats it as an unknown publisher and shows “Windows protected your PC”. That is expected. To continue:',
      steps: ['More info', 'Run anyway'],
      faq: 'See the FAQ answer',
    },
    author: {
      title: 'A word from the author',
      text: 'Rohfa is first of all my everyday tool. I built it for developers who work with coding agents, and I keep evolving it with what I live through using it.',
      signature: 'Thykimik',
    },
  },
  requirements: {
    title: 'Requirements',
    items: [
      ['Windows', 'Only Windows is packaged for now.'],
      ['A coding agent', 'A command-line coding agent, Claude Code or Codex, for chat and agents. Rohfa offers to install it on first launch.'],
      ['git and gh', 'Git and the GitHub CLI are used to detect PRs, validate tasks and publish releases. The Rohfa installer installs them if they are missing.'],
    ],
  },
  cta: { title: 'Try Rohfa', text: 'Install it, open a project folder, and create your first task.' },
  footer: { label: 'Footer', releases: 'GitHub releases', version: 'Current version', source: 'Source code', madeBy: 'Made by' },
  docs: {
    title: 'Documentation',
    lead: 'The essentials to install Rohfa and understand how it stores your data.',
    toc: 'On this page',
    sections: [
      {
        id: 'installation',
        title: 'Installation',
        html: `<p>Download the <code>Rohfa-Setup.exe</code> installer from the <a href="{HOME}">home page</a>, then run it. It installs for the current user and you can pick the folder.</p>
<p>Before the first launch, check that <code>claude</code>, <code>git</code> and <code>gh</code> are available in a terminal, and that <code>gh auth status</code> shows you are logged in.</p>
<p>Windows may show a warning on first launch: see the <a href="{FAQ}#smartscreen">FAQ</a>.</p>`,
      },
      {
        id: 'mises-a-jour',
        title: 'Updates',
        html: `<p>The installed app checks by itself whether a new version is available and downloads it. No account is needed.</p>`,
      },
      {
        id: 'premier-projet',
        title: 'Opening a project',
        html: `<p>Pick a folder: it can be an existing code repository. Rohfa creates a <code>.rohfa/</code> subfolder and writes nothing else into the project. You can open several projects at once, and they are restored on startup.</p>`,
      },
      {
        id: 'donnees',
        title: 'Data format',
        html: `<pre><code>&lt;project&gt;/
  .rohfa/board.json            columns + task number counter
  .rohfa/project.json          project options (editor, release script, agent permissions…)
  .rohfa/tasks/&lt;uuid&gt;.md       a task: frontmatter + Markdown description
  .rohfa/epics/&lt;uuid&gt;.md       an epic
  .rohfa/releases/&lt;uuid&gt;.md    a release (a manual milestone, not a semver version)
  .rohfa/notes/&lt;uuid&gt;.md       a note
  .rohfa/chats/&lt;uuid&gt;.json     a conversation with the agent</code></pre>
<p>There is no index: Rohfa rereads the folders on every load. A task file created outside the app is written <strong>without</strong> a <code>number</code>: Rohfa numbers it on the next load.</p>`,
      },
      {
        id: 'cycle-tache',
        title: 'Task lifecycle',
        html: `<p>A task goes through <strong>To do</strong>, <strong>In progress</strong> (an agent is working), <strong>To validate</strong> (a PR is detected), <strong>Validated</strong> (you reviewed and validated it), then <strong>Done</strong> once the release containing its commit is published. In progress, Validated and Done tasks are locked in the UI: read-only editor, cards that can’t be dragged, delete hidden.</p>
<p>If a task stays In progress with no active agent, you can restart it or put it back to To do.</p>`,
      },
      {
        id: 'release',
        title: 'Publishing a version',
        html: `<p>Rohfa’s Release console triggers your project’s GitHub Actions workflow (“New release”), follows its steps, and “Publish” makes the release public. The contract between Rohfa and your project’s release script is described in the application repository.</p>`,
      },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    description: 'Answers about Rohfa: the SmartScreen warning, macOS and Linux, the AI agent you need, where your data lives, git and the GitHub CLI.',
    items: [
      { id: 'smartscreen', q: 'Windows says “Windows protected your PC”. What do I do?', a: '<p>The Rohfa installer is not signed with a code-signing certificate yet, so Windows SmartScreen treats it as coming from an unknown publisher. Click <strong>More info</strong>, then <strong>Run anyway</strong>.</p><p>If Windows blocks Rohfa without offering “Run anyway”, it is most likely <strong>Smart App Control</strong>: it blocks unsigned apps whose reputation it does not know, and Microsoft states there is no way to bypass it for a single app. Your choices: turn Smart App Control off (Windows Security, App &amp; browser control, Smart App Control settings), or wait until Rohfa is signed. Microsoft says recent Windows updates let you turn it back on without reinstalling Windows; on an older build, turning it off may be permanent. Whether to lower that protection is your call: Rohfa does not ask you to.</p>' },
      { id: 'plateformes', q: 'Is Rohfa available on macOS and Linux?', a: '<p>Not yet. Only Windows is packaged and published for now.</p>' },
      { id: 'agent-ia', q: 'Do I need an AI agent?', a: '<p>Yes for chat and agents: you need a command-line coding agent. Rohfa works with Claude Code (the <code>claude</code> command) or Codex (the <code>codex</code> command), on your PATH; it can install them for you on first launch. The board, notes and releases work without it. Calls go through your own installation and account; Rohfa shows the tokens and cost of every turn and job.</p>' },
      { id: 'donnees', q: 'Where is my data stored?', a: '<p>In your project folder, under <code>.rohfa/</code>, as Markdown and JSON files. Rohfa has no database and no online account. You can commit that folder with your code, or add it to your <code>.gitignore</code>.</p>' },
      { id: 'edition', q: 'Can I edit tasks without going through Rohfa?', a: '<p>Yes, by design. An editor, a script or an AI agent can read and write the files. Rohfa rereads the folders on every load.</p>' },
      { id: 'git', q: 'Why git and the GitHub CLI?', a: '<p>To detect the PRs opened by agents, validate tasks and run releases. A task’s workflow relies on one worktree and one PR per task.</p>' },
      { id: 'sources', q: 'Where is the source code?', a: '<p>Rohfa’s source code is not public: the app is distributed as a Windows installer.</p>' },
    ],
  },
  changelog: {
    title: 'Changelog',
    lead: 'The version history of Rohfa, generated from the application’s commits.',
    empty: 'The version list could not be loaded while building the site.',
    download: 'Download',
    pagesLabel: 'Changelog pages',
    newer: 'Newer versions',
    older: 'Older versions',
    pageOf: (n: number, total: number) => `Page ${n} of ${total}`,
  },
  roadmap: {
    title: 'Roadmap',
    lead: 'What Rohfa is working on, taken from Rohfa’s own task board. There are no dates: the order can change.',
    groups: [
      {
        name: 'In progress',
        text: 'Work that has already started and will land in an upcoming version.',
        tone: 'doing',
        items: [
          { title: 'The chat creates and edits your tasks', text: 'Today, the agent writes task files itself. Rohfa will give it a dedicated tool: tasks created or changed from the chat show up on the board right away, without reloading the project.' },
          { title: 'An isolated workspace per task', text: 'Run creates one git worktree per task and starts the agent inside it. Two agents in parallel, or an agent and a release, no longer step on each other.' },
          { title: 'Lighter, tunable agents', text: 'A lighter startup for autonomous sessions, model and effort for agents settable per project, and the task type inferred from the PR title.' },
        ],
      },
      {
        name: 'Under consideration',
        text: 'Ideas with no commitment: they depend on how much they matter in real use.',
        tone: 'todo',
        items: [
          { title: 'Other AI agents', text: 'Rohfa works with Claude Code and Codex today. The call to the agent is isolated behind an interface (the agentProvider setting), which opens the door to other command-line coding tools.' },
          { title: 'macOS and Linux', text: 'Only Windows is published today. Other platforms need a dedicated build setup, for example a Mac for the macOS installer.' },
          { title: 'Signed installer', text: 'Signing the Windows installer with a code-signing certificate would show the publisher’s name and let reputation build up from one version to the next. It would not remove the SmartScreen warning right away: that goes away once reputation is established.' },
        ],
      },
    ],
  },
  notFound: { title: 'Page not found', text: 'This page does not exist, or its address has changed.', home: 'Back to the home page' },
}
