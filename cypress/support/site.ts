export const pages = [
  { path: '/', root: '#jcds-home-hero', heading: /professional agricultural drone & geospatial solutions/i },
  { path: '/services', root: '#jcds-svc-hero', heading: /professional drone solutions for eastern oregon/i },
  { path: '/about', root: '#jcds-about', heading: /local roots.*advanced technology.*practical results/i },
  { path: '/real-estate-photography', root: '#jcds-real-estate-landing', heading: /showcase the property.*capture the possibilities/i },
  { path: '/real-estate-packages', root: '#jcds-packages-navy', heading: /exceptional imagery.*competitive pricing/i },
  { path: '/lost-pet-search', root: '#jcds-pet', heading: /when your pet is missing.*every perspective matters/i },
  { path: '/portfolio', root: '#jcds-portfolio', heading: /aerial data.*imagery.*real-world results/i },
  { path: '/contact', root: '#jcds-contact', heading: /new perspective to work/i },
  { path: '/pet-search-request', root: 'main', heading: /request a pet search/i },
];
export const homepageSections = ['hero','services','featured-real-estate','technology','portfolio','why-us','pet-search','contact'].map(s => `#jcds-home-${s}`);
export const serviceSections = ['agriculture','mapping','thermal','ranch','real-estate','lost-pet','specialized'].map(s => `jcds-svc-${s}`);
export const textOf = ($el: JQuery) => $el.text().replace(/\s+/g,' ').trim();
export function dismissCookies() {
  cy.get('body').then($body => {
    const button = $body.find('button:visible').filter((_i, el) => /^(decline|reject all|reject non-essential)$/i.test(el.textContent?.trim() || ''));
    if (button.length) cy.wrap(button.first()).click();
  });
}
export function visitPage(path: string) {
  cy.visit(path); cy.get('main#page, main').first().should('be.visible'); dismissCookies();
}
export function formField(label: RegExp) {
  return cy.get('main form label').filter((_i, el) => label.test(el.textContent || '')).should('have.length',1).then($label => {
    const id = $label.attr('for');
    if (id) return cy.get(`[id="${id}"]`);
    return cy.wrap($label).find('input, select, textarea').should('have.length',1);
  });
}
export function expectPath(href: string | undefined, path: string, hash = '') {
  expect(href,'link destination').to.be.a('string').and.not.be.empty;
  const url = new URL(href!, Cypress.config('baseUrl')!);
  expect(url.origin).to.eq(new URL(Cypress.config('baseUrl')!).origin);
  expect(url.pathname.replace(/\/$/,'') || '/').to.eq(path);
  expect(url.hash).to.eq(hash);
}
export function checkLink(selector: string, label: RegExp, path: string, hash = '') {
  cy.contains(selector,label).should('be.visible').invoke('attr','href').then(href => expectPath(href,path,hash));
}
export function expectPhone(href: string | undefined) {
  expect(href).to.match(/^tel:/i); expect(href!.slice(4).replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'')).to.eq('5414060359');
}
// Discover the storefront from the public navigation; override via config if hidden.
export function visitShop() {
  const configured = Cypress.expose('shopPath') as string | undefined;
  if (configured) { visitPage(configured); return; }
  visitPage('/');
  cy.get('header a[href], footer a[href]').then($links => {
    const found = $links.toArray().find(a => /photography\s*(?:&|and)\s*gifts|^shop$/i.test(a.textContent?.trim() || ''));
    expect(found, 'storefront link; set JCDS_SHOP_PATH if not in navigation').to.exist;
    const href = found!.getAttribute('href')!;
    const target = new URL(href,Cypress.config('baseUrl')!);
    expect(target.origin).to.eq(new URL(Cypress.config('baseUrl')!).origin);
    visitPage(target.pathname + target.search);
  });
}
