# Install into your existing JCDS repository

This ZIP is a source-only replacement, not a new Git repository. It intentionally excludes `.git`, `node_modules`, reports, credentials and macOS metadata. Preserve your current clone, history and remote.

1. Extract the ZIP into Downloads (the top directory is `cypress-scheduled-starter`).
2. In Terminal, change into your **existing** clone. Check `git status` and commit or stash unrelated work first.
3. Create a branch and copy the updated files over the clone:

```sh
git switch -c qa/website-redesign
rsync -av --exclude='.git' --exclude='node_modules' --exclude='.env' --exclude='cypress.env.json' ~/Downloads/cypress-scheduled-starter/ ./
nvm use
npm ci
npm run typecheck
npm run test:smoke -- --browser chrome
npm run test:regression -- --browser chrome
```

No `--delete` flag is used: unrelated repository files are retained. If your extracted directory differs, adjust the source path. Before running, set `JCDS_SHOP_PATH` and `JCDS_CUSTOM_PRINT_PATH` if needed (see README).

4. Review failures. A missing new section ID may mean the live page is still old or the Code Block was modified. A failing service link may mean the homepage button still needs its new anchor. Correct the site or intentionally revise the expected contract rather than suppressing failures.
5. Review changes and publish a branch:

```sh
git status --short
git diff --stat
git add cypress cypress.config.ts .github/workflows README.md INSTALL-JCDS.md VALIDATION.md
git diff --cached --stat
git commit -m "Expand JCDS Cypress coverage for redesigned website"
git push -u origin qa/website-redesign
```

Open a pull request against main. The existing smoke workflow runs on the PR. Run full regression locally before merge, or manually from Actions once the updated workflow is available on the default branch. Check JUnit artifacts and failure screenshots/videos. Do not commit `.env`, secrets, dependencies or test recordings.
