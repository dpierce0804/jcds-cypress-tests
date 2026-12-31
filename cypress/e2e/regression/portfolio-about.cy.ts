import { visitPage } from '../../support/site';
describe('About and portfolio', () => {
  it('About presents company story, owner, technology and process', () => {
    visitPage('/about'); for(const id of ['ja-story','ja-owner','ja-technology','ja-process','ja-difference','ja-region','ja-contact']) cy.get(`#${id}`).should('be.visible');
    cy.get('#ja-owner').should('contain.text','Derrick Pierce'); cy.get('#jcds-about a[href="/services"]').first().should('be.visible');
  });
  it('portfolio quick navigation and project destinations', () => {
    visitPage('/portfolio'); for(const id of ['jp-agriculture','jp-selected','jp-architecture','jp-thermal']) { cy.get(`#jcds-portfolio a[href="#${id}"]`).first().click(); cy.location('hash').should('eq',`#${id}`); cy.get(`#${id}`).should('be.visible'); }
    for(const path of ['/portfolio/island-park-cabin','/portfolio/mill-creek-property','/portfolio/easter-oregon']) { cy.get('#jcds-portfolio a[href]').filter((_i,a)=>new URL(a.getAttribute('href')!,Cypress.config('baseUrl')!).pathname===path).should('exist'); cy.request(path).its('status').should('eq',200); }
    cy.visit('/portfolio/easter-oregon'); for(const id of ['architecture-facilities','aerial-photography','landscapes','videography']) cy.get(`#${id}`).should('exist');
  });
});
