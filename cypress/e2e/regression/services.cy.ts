import { visitPage, serviceSections, checkLink } from '../../support/site';
describe('Services section navigation', () => {
  for (const id of serviceSections) {
    it(`renders and reaches #${id}`, () => {
      visitPage('/services');
      cy.get(`#${id}`).should('have.length',1).and('be.visible');
      {
        cy.get(`#jcds-svc-overview a[href="#${id}"]`).should('be.visible').click();
        cy.location('hash').should('eq',`#${id}`);
        cy.get(`#${id}`).should('be.visible');
      }
    });
  }
  it('links to dedicated services and shows the project workflow', () => {
    visitPage('/services');
    checkLink('#jcds-svc-real-estate a',/explore pricing/i,'/real-estate-packages');
    checkLink('#jcds-svc-lost-pet a',/request a pet search/i,'/pet-search-request');
    cy.get('#jcds-svc-process').should('contain.text','Define').and('contain.text','Deliver');
    cy.get('#jcds-svc-specialized').should('contain.text','Feedlots');
  });
});
