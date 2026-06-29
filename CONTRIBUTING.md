# Contributing to Unsent

Thank you for being here. Unsent is a small, calm project, and thoughtful
contributions of any size are genuinely welcome — bug reports, copy tweaks,
accessibility fixes, and features alike.

## Filing issues

Found a bug or have an idea? Please
[open an issue](https://github.com/classthandstrategies-ai/unsent/issues).

A helpful issue includes:

- What you expected to happen, and what actually happened.
- Steps to reproduce (for bugs).
- Your browser and OS, if relevant.
- A screenshot or short recording, if it helps tell the story.

Because Unsent is private and fully local, please never include the contents of
your letters in an issue.

## Branch naming

Please branch from `main` using a short, descriptive name:

- `feature/<short-description>` — for new features.
- `fix/<short-description>` — for bug fixes.

For example: `feature/keyboard-shortcuts` or `fix/archive-date-format`.

## Pull request process

1. Fork the repo and create your branch from `main`.
2. Make your change, keeping the warm, spare tone of the existing copy and UI.
3. Before opening a PR, run both of these locally and make sure they pass:

   ```bash
   npm run lint
   npm run build
   ```

4. Open a pull request against `main` with a clear description of what changed
   and why. Link any related issue.
5. A maintainer will review. We may suggest small changes — that's normal and
   part of the process.

Keep PRs focused; smaller, single-purpose PRs are easier to review and merge.

Thanks again for helping make Unsent better.
