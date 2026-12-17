# Rohfa Releases

This repo hosts only release artifacts (installers) for [Rohfa](https://github.com/Thykimik/rohfa-app) — no source code.

It exists as a separate public repo so the installed app can check for updates without requiring authentication, while the app's source stays private.

## Prerequisites

Rohfa drives AI coding agents through your tools, so it needs these on your machine before you download it:

- [git](https://git-scm.com/download/win)
- [GitHub CLI (`gh`)](https://cli.github.com), signed in to a GitHub account (`gh auth login`)
- at least one agent: [Claude Code](https://code.claude.com/docs/en/setup) or [Codex](https://developers.openai.com/codex/cli)

The Windows installer detects these tools and can install the ones that are missing. It does not sign in to gh or to the agent, and it does not set up your git identity: do that afterwards, Rohfa guides you through it on first launch.
