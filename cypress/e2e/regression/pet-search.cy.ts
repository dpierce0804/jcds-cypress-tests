import { formField, expectPath, visitPage, checkLink, textOf } from '../../support/site';
describe('Lost pet search', () => {
  beforeEach(() => visitPage('/lost-pet-search'));
  it('keeps each price, duration and deployment count associated with its package', () => {
    for (const [name, price, hours, deployments] of [['Focused',300,3,1],['Extended',500,6,2],['Comprehensive',750,10,3]] as const) {
      cy.contains('#jp-packages article h3', `${name} Search`).closest('article').should($card => {
        const text = textOf($card); expect(text).to.include(`$${price}`); expect(text).to.match(new RegExp(`up to ${hours} hours`, 'i')); expect(text).to.match(new RegExp(`${deployments} deployment`, 'i'));
      }).find('a').first().invoke('attr','href').then(href => expectPath(href,'/pet-search-request'));
    }
    cy.get('#jcds-pet').should($page => { const text = textOf($page); for (const value of ['10%', '$270', '$450', '$675', '75 driving miles', '$1.00 per mile', '7 consecutive days']) expect(text).to.include(value); });
  });
  it('opens and closes every native FAQ', () => {
    cy.get('#jcds-pet details').should('have.length',6).each(($detail) => {
      cy.wrap($detail).should('not.have.attr','open');
      cy.wrap($detail).find('summary').click();
      cy.wrap($detail).should('have.attr','open').find('p').should('be.visible');
      cy.wrap($detail).find('summary').click();
      cy.wrap($detail).should('not.have.attr','open');
    });
    cy.contains('#jcds-pet summary', /guarantee.*find my pet/i).click().parent().should('contain.text','cannot be guaranteed');
  });
  it('opens the dedicated request form', () => {
    checkLink('#jcds-pet a', /request a pet search/i, '/pet-search-request');
    cy.contains('#jcds-pet a', /request a pet search/i).click();
    cy.location('pathname').should('eq','/pet-search-request');
    cy.get('main form').should('be.visible');
  });
});
describe('Pet request form structure (no submission)', () => {
  beforeEach(() => {
    visitPage('/pet-search-request');
  });

  it('shows key customer and search fields', () => {
    const labels = [
      /^First Name/i,
      /^Last Name/i,
      /^Email Address/i,
      /^Species \/ Breed/i,
      /^Color \/ Identifying/i,
      /^Last Known Location/i,
      /^Date Last Seen/i,
    ];

    for (const label of labels) {
      formField(label)
        .should('be.visible')
        .and('be.enabled');
    }

    cy.contains('main form', 'Mobile Phone')
      .should('be.visible');

    cy.get('main form input[id^="phone-"]')
      .should('be.visible')
      .and('be.enabled');

    // Inspect the submit control without clicking or submitting.
    // Squarespace may render it outside the form element.
    cy.get('main')
      .find('button, input[type="submit"], [role="button"]')
      .filter((_index, element) => {
        const text =
          element.tagName === 'INPUT'
            ? (element as HTMLInputElement).value
            : element.textContent || '';

        return /SEND\s+PET\s+SEARCH\s+REQUEST/i.test(text);
      })
      .should('have.length', 1)
      .and('be.visible');
  });

  it('package options match the published prices and can be selected', () => {
    formField(/^Requested Search Package/i)
      .should('have.attr', 'required');

    formField(/^Requested Search Package/i)
      .find('option')
      .then(($options) => {
        const text = $options
          .toArray()
          .map((option) => option.textContent || '')
          .join(' | ');

        expect(text).to.match(
          /Focused Search.*3 Hours.*\$300/
        );
        expect(text).to.match(
          /Extended Search.*6 Hours.*2 Deployments.*\$500/
        );
        expect(text).to.match(
          /Comprehensive Search.*10 Hours.*3 Deployments.*\$750/
        );
        expect(text).not.to.contain('$495');
      });

    formField(/^Requested Search Package/i)
      .find('option')
      .contains(/Focused Search/)
      .invoke('val')
      .then((value) => {
        formField(/^Requested Search Package/i)
          .select(String(value))
          .should('have.value', value);
      });
  });

  it('shows contact choices and both acknowledgment checkboxes', () => {
    formField(/^Preferred Contact Method/i)
      .find('option')
      .then(($options) => {
        const choices = $options
          .toArray()
          .map((option) => option.textContent?.trim());

        expect(choices).to.include.members([
          'Phone',
          'Text',
          'Email',
        ]);
      });

    const acknowledgments = [
      /^I understand that submitting this request/i,
      /^I understand that drone-assisted search services/i,
    ];

    for (const label of acknowledgments) {
      formField(label)
        .should('have.attr', 'type', 'checkbox')
        .and('not.be.checked');
    }

    cy.get('main').should(
      'contain.text',
      'does not confirm service availability'
    );
  });
});
