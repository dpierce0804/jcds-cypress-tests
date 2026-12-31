import { pages, visitPage, visitShop } from '../../support/site';
describe('Critical page availability and redesign markers', () => {
  for (const page of pages) {
    it(`${page.path} loads its intended content`, () => {
      cy.request(page.path).its('status').should('eq',200);
      visitPage(page.path);
      cy.location('pathname').should('eq',page.path);
      cy.title().should('match',/Jaxen Creek/i);
      cy.get(page.root).should('be.visible');
      cy.contains(`${page.root} h1, ${page.root} h2`,page.heading).should('be.visible');
    });
  }
  it('Photography & Gifts storefront loads', () => { visitShop(); cy.get('#jcds-gifts').should('be.visible'); cy.contains('#jcds-gifts h1',/bring the outdoors home/i).should('be.visible'); });
});
