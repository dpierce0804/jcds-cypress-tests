import { visitShop, visitPage } from '../../support/site';
describe('Photography & Gifts (no purchases)', () => {
  it('shows categories and collection navigation', () => {
    visitShop(); cy.get('#jcds-gifts .jg-card').should('have.length',3);
    for(const id of ['jcds-gifts-custom','jcds-gifts-shop']) { cy.get(`#jcds-gifts a[href="#${id}"]`).first().click(); cy.location('hash').should('eq',`#${id}`); cy.get(`#${id}`).should('be.visible'); }
    cy.get('#jcds-gifts').should('contain.text','Photo puzzles').and('contain.text','Metal prints');
  });
  it('native product collection has a reachable product page', () => {
    visitShop();
    cy.get('main a[href*="/p/"], main a[href*="/products/"]').filter(':visible').should('have.length.at.least',1).first().invoke('attr','href').then(href=> {
      const url=new URL(href!,Cypress.config('baseUrl')!); expect(url.origin).to.eq(new URL(Cypress.config('baseUrl')!).origin); visitPage(url.pathname); cy.get('main').should('contain.text','$'); cy.get('main button, main [role="button"], main input[type="submit"]').filter(':visible').filter((_i,e)=>/add to cart|sold out|out of stock/i.test(e.textContent || (e as HTMLInputElement).value || '')).should('have.length.at.least',1);
    });
  });
  it('custom print request form is reachable', () => {
    visitShop();
    const configured=Cypress.expose('customPrintPath') as string | undefined;
    if(configured) visitPage(configured); else cy.contains('#jcds-gifts a',/request a custom quote/i).invoke('attr','href').then(href=> {const url=new URL(href!,Cypress.config('baseUrl')!); expect(url.pathname,'dedicated custom print request, not general contact').not.to.eq('/contact'); visitPage(url.pathname);});
    cy.get('main form').should('be.visible'); cy.get('main form input[type="email"]').should('exist');
  });
});
