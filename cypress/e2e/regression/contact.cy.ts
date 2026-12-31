import { expectPhone, visitPage, checkLink } from '../../support/site';
describe('Contact page and native form (no submission)', () => {
  beforeEach(() => visitPage('/contact'));
  it('retains published contact details and the inquiry anchor', () => {
    cy.get('#jcds-contact a[href^="tel:"]').first().invoke('attr','href').then(expectPhone);
    cy.get('#jcds-contact a[href="mailto:service@jaxencreekdroneservices.com"]').should('exist');
    cy.get('#jcds-contact a[href="sms:+15414060359"]').should('exist');
    cy.get('#jcds-contact').should('contain.text','Baker City');
    cy.get('#jcds-contact a[href="#jcds-contact-inquiry"]').first().click();
    cy.location('hash').should('eq','#jcds-contact-inquiry'); cy.get('#jcds-contact-inquiry').should('be.visible');
    checkLink('#jcds-contact a',/request a pet search/i,'/pet-search-request');
  });
  it('native contact form accepts typed data without sending it', () => {
    cy.get('main form:visible').first().within(() => {
      cy.get('input[type="email"]').should('be.enabled').type('qa@example.invalid').should('have.value','qa@example.invalid');
      cy.get('textarea').first().should('be.enabled').type('Cypress QA — do not submit').should('have.value','Cypress QA — do not submit');
      cy.get('button[type="submit"], input[type="submit"]').should('exist');
    });
  });
});
