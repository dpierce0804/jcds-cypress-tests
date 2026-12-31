# Coverage and validation

| Area | Automated checks |
|---|---|
| Availability | Nine known page paths plus discovered/configured storefront; headings, redesign root IDs, response and page titles |
| Home | Eight section IDs, six cards, hero anchor, all six service destinations, quote and pricing paths, desktop/mobile navigation |
| Services | Seven detailed anchors, internal navigation, real estate/pet CTAs, workflow and specialized applications |
| About | Owner, story, technology, process, values, service area and contact sections |
| Real estate | Landing-to-pricing path; Base/Pro/Plus prices, photo limits, Zillow tours, room measurements, comparison rows, rural and add-on prices |
| Lost pet | Package prices/durations/deployments, discount, travel and policy text, six native FAQ accordions, request form link |
| Pet request | Existing field, options, package selection, contact preferences and acknowledgments tests retained |
| Portfolio | Category anchors, project paths, Eastern Oregon section anchors |
| Contact | Phone/email/SMS, inquiry anchor, native form visibility and typed input; no submission |
| Photography & Gifts | Category cards, shop/custom anchors, native product page, price and purchase control, dedicated custom form |
| Link integrity | First-party header/main/footer links, same-page and cross-page fragment targets, HTTP GET status |
| Responsive | 1440, 768 and 390 px widths; horizontal overflow and visible inline image loading |

## Validation performed in preparation

- Inspected the uploaded archive, existing workflows, specs and dependency lock.
- Reviewed supplied HTML redesign files for actual section IDs, links, package contents and FAQ markup.
- Ran TypeScript compilation successfully with the dependencies from the uploaded archive.
- Browser execution NOT performed: Cypress 15.21.1 Linux binary is absent; production hostname DNS resolution also failed in the runner. A passing typecheck is not a passing browser suite.
- Public web retrieval showed older snapshots for several pages despite installation confirmations. New IDs are intentionally asserted; the first live run may identify publishing or caching discrepancies.
- Store and custom print URLs must be discovered or configured; product selectors may require adjustment to the active Squarespace template.

## Manual or staging QA still needed

- Visual design, colors, accessibility (keyboard navigation, screen reader, WCAG contrast), image background loading and performance metrics.
- Submit a clearly marked test inquiry for contact, pet request and custom print; verify email delivery, storage, confirmation and spam handling.
- Product variants, add/remove cart, shipping and tax, checkout sandbox payment, order routing and Printify/Printique fulfillment. Do not run real checkout in scheduled production tests.
- Verify mobile navigation at additional widths, actual Safari/iOS behavior, portfolio video playback and all external URLs.
- Check SEO titles, descriptions, canonical URLs and search indexing. Automated title checks are a minimal baseline, not an SEO audit.

Tests intentionally fail on missing expected content instead of skipping. Review failures against current published HTML before changing assertions.
