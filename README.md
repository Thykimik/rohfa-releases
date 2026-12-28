# <img src="public/favicon.svg" alt="" width="40" align="top"> Rohfa

**Run Claude Code and Codex coding agents from a kanban board, without losing control.** One task is one pull request that you review, and agents never merge. Free, for Windows.

[Website](https://thykimik.github.io/rohfa-releases/en/) · [Download the latest installer](https://github.com/Thykimik/rohfa-releases/releases/latest) · [Changelog](https://thykimik.github.io/rohfa-releases/en/changelog/) · [Site en français](https://thykimik.github.io/rohfa-releases/)

## What it does

- **A board that runs agents.** Five columns, from To do to Done. Run starts an agent on a task in its own git worktree and branch, and several can run in parallel. The "Up next" queue chains the tasks you pick.
- **One task, one PR.** The PR lands in "To validate" with its CI status. You review it and validate it. When a check fails, "Fix CI" resumes the agent's session.
- **A chat that plans the work.** The chat proposes an epic and splits it into tasks. Attach files, and pick Claude Code or Codex, the model and the effort. Notes can become epics too.
- **Files, not a database.** Tasks, epics, notes and releases are Markdown and JSON files in `.rohfa/`, inside your repository. Your agent, your editor or any script can read and edit them.
- **Releases.** The built-in release suggests a version from Conventional Commits, pushes the tag and moves the delivered tasks to Done.
- **No account, no telemetry.** Outside collab projects (still in development), Rohfa only goes online for the AI agent, for git and gh, and to check for updates on this repository. Token usage and cost show for every chat turn and job.

## Prerequisites

Rohfa drives AI coding agents through your tools:

- [git](https://git-scm.com/download/win) and the [GitHub CLI (`gh`)](https://cli.github.com): the Windows installer installs them if they are missing.
- an agent, [Claude Code](https://code.claude.com/docs/en/setup) or [Codex](https://developers.openai.com/codex/cli): the installer does not install it. Rohfa installs it from its own first-launch steps.

The Windows installer detects these tools and can install the ones that are missing. It does not sign in to gh or to the agent, and it does not set up your git identity: do that afterwards, Rohfa guides you through it on first launch.

## Install

Download `rohfa-x.y.z-setup.exe` from the [latest release](https://github.com/Thykimik/rohfa-releases/releases/latest) and run it. The installer is not signed with a code-signing certificate yet, so Windows SmartScreen shows "Windows protected your PC" the first time. Click **More info**, then **Run anyway** ([FAQ](https://thykimik.github.io/rohfa-releases/en/faq/#smartscreen)). The installed app updates itself.

## About this repository

This repository holds the Windows installers, published as releases, and the source of the website. The installed app checks it for updates, which works without authentication. The app's own source code is private.
Signing in is not done by the installer: sign in to GitHub (`gh auth login`) and to your agent, and set up your git identity. Rohfa guides you through it on first launch.
