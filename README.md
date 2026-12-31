# JCDS Cypress website tests — website redesign baseline

Production-safe browser checks for https://jaxencreekdroneservices.com.

## Run locally

Use Node 24 (`nvm use`), then:

```sh
npm ci
npm run typecheck
npm run test:smoke -- --browser chrome
npm run test:regression -- --browser chrome
```

Use `npm run cy:open` for interactive debugging. No local server is needed. Full regression includes smoke. Tests use the exact section IDs and content in the December 2026 delivered redesign HTML. If a deployment has older markup, tests should fail instead of silently accepting the old design.

## Storefront configuration

The shop slug and custom print form slug could not be independently verified. Set these optional GitHub repository **Actions variables** (Settings → Secrets and variables → Actions → Variables), or shell variables before running:

- `JCDS_SHOP_PATH`: actual path of the Photography & Gifts shop, beginning with `/`. Otherwise the suite tries to discover it from the site's header/footer links.
- `JCDS_CUSTOM_PRINT_PATH`: actual path of the dedicated custom print form. Otherwise the test follows the custom quote link and requires it to lead to a dedicated form rather than `/contact`.
- `BASE_URL`: GitHub override for the production base URL. Locally use `CYPRESS_BASE_URL`. The supplied redesign includes absolute production links; changing the target domain may require changing those links and expectations as well.

The supplied store HTML has a custom quote link pointing to `/contact`. Correct it in Squarespace if it still does so. Setting the form override checks the form itself; it does not repair the link.

## Coverage and safe boundaries

See [VALIDATION.md](VALIDATION.md) for the coverage matrix, remaining manual QA and validation status. No tests submit a form, add inventory to a cart, complete checkout, send email/SMS or place orders. Native product links, prices and purchase-control visibility are checked. Actual payment, fulfillment, form delivery and Printify/Printique integration require manual or separately provisioned staging tests.

## GitHub Actions

Existing schedules retained: smoke weekdays at 7:15 AM Pacific; regression daily at 3:30 AM Pacific. Smoke also runs on pushes and pull requests to main. Manual browser choice remains. Node 24, existing action versions, JUnit reporting, failure screenshots/videos and optional Slack notifications remain in place. Regression timeout extended to 60 minutes for expanded coverage. No credentials are included. Configure `SLACK_WEBHOOK_URL` as a secret only if desired.

See [INSTALL-JCDS.md](INSTALL-JCDS.md) for safe migration into your existing Git repository.
