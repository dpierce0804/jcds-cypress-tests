import { visitPage, checkLink, homepageSections } from '../../support/site';
describe('Homepage navigation', () => {
  it('contains each redesigned homepage section and six service cards', () => {
    visitPage('/'); for(const id of homepageSections) cy.get(id).should('have.length',1).and('be.visible');
    cy.get('#jcds-home-services .jh-card').should('have.length',6);
    cy.get('#jcds-home-hero a[href="#jcds-home-services"]').click(); cy.location('hash').should('eq','#jcds-home-services');
  });
  for (const [label, path, hash] of [[/explore agriculture/i,'/services','#jcds-svc-agriculture'],[/explore mapping/i,'/services','#jcds-svc-mapping'],[/explore thermal/i,'/services','#jcds-svc-thermal'],[/explore ranch/i,'/services','#jcds-svc-ranch'],[/explore real estate/i,'/real-estate-photography',''],[/search services.*pricing/i,'/lost-pet-search','']] as const) {
    it(`homepage destination ${label}`, () => {
      visitPage('/'); checkLink('#jcds-home-services a',label,path,hash);
      cy.contains('#jcds-home-services a',label).click(); cy.location('pathname').should('eq',path);
      if(hash) { cy.location('hash').should('eq',hash); cy.get(hash).should('be.visible'); }
    });
  }
  it('quote and pricing journeys', () => {
    visitPage('/'); checkLink('#jcds-home-featured-real-estate a',/explore pricing/i,'/real-estate-packages');
    cy.contains('#jcds-home-hero a',/request a quote/i).click(); cy.location('pathname').should('eq','/contact'); cy.get('#jcds-contact').should('be.visible');
  });
  it('desktop menu and mobile menu provide core navigation', () => {
    visitPage('/');
    for (const path of ['/services','/about','/contact']) cy.get('header a[href]').filter((_i,a) => new URL(a.getAttribute('href')!,Cypress.config('baseUrl')!).pathname===path).filter(':visible').should('have.length.at.least',1);
    cy.viewport('iphone-x'); visitPage('/');
    cy.get('header button[data-test="header-burger"]:visible').click();
    cy.contains('header nav.header-menu-nav-list a:visible',/lost\s+pet\s+search/i).click();
    cy.location('pathname').should('eq','/lost-pet-search'); cy.get('#jcds-pet').should('be.visible');
  });
});
