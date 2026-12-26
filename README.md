# Rohfa Releases

This repo hosts only release artifacts (installers) for [Rohfa](https://github.com/Thykimik/rohfa-app) — no source code.

It exists as a separate public repo so the installed app can check for updates without requiring authentication, while the app's source stays private.

## Prerequisites

Rohfa drives AI coding agents through your tools:

- [git](https://git-scm.com/download/win) and the [GitHub CLI (`gh`)](https://cli.github.com): the Windows installer installs them if they are missing.
- an agent, [Claude Code](https://code.claude.com/docs/en/setup) or [Codex](https://developers.openai.com/codex/cli): the installer does not install it. Rohfa installs it from its own first-launch steps.

Signing in is not done by the installer: sign in to GitHub (`gh auth login`) and to your agent, and set up your git identity. Rohfa guides you through it on first launch.
