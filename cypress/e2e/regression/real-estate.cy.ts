import { visitPage, checkLink, expectPath, textOf } from '../../support/site';
describe('Real estate pricing and deliverables', () => {
  it('landing page leads to published packages', () => {
    visitPage('/real-estate-photography');
    cy.get('#jcds-real-estate-landing').should('contain.text','Zillow 3D Home').and('contain.text','$149').and('contain.text','$249');
    checkLink('#jcds-real-estate-landing a',/explore pricing/i,'/real-estate-packages');
    cy.contains('#jcds-real-estate-landing a',/explore pricing/i).click(); cy.location('pathname').should('eq','/real-estate-packages');
  });
  it('matches each package and comparison table', () => {
    visitPage('/real-estate-packages');
    for (const [name,price,ground,aerial,size] of [['BASE',149,25,5,'1,500'],['PRO',349,40,10,'2,500'],['PLUS',549,40,15,'3,500']] as const) {
      cy.contains('#jcds-packages-navy article h3',`${name} PACKAGE`).closest('article').should($card => {
        const text=textOf($card); for(const s of [`$${price}`,`Up to ${ground} interior and exterior`, `Up to ${aerial} aerial`, 'Zillow 3D Home tour',size,'MLS-ready']) expect(text).to.include(s);
        if(name==='BASE') expect(text).not.to.include('room measurements'); else expect(text).to.include('Interior room measurements');
        if(name==='PLUS') { expect(text).to.include('cinematic property video'); expect(text).to.include('virtual twilight'); }
      }).find('a').first().invoke('attr','href').then(href=>expectPath(href,'/contact'));
    }
    for(const [label,...values] of [['Package price','$149','$349','$549'],['Aerial photographs','Up to 5','Up to 10','Up to 15'],['Zillow 3D Home tour','Included','Included','Included'],['Interior room measurements','—','Included','Included']]) {
      cy.contains('#jcds-packages-navy tr',label).find('td').should($cells => { expect($cells.toArray().map(x=>x.textContent?.trim()).slice(-3)).to.deep.eq(values); });
    }
    cy.get('#jcds-packages-navy .jcds-ranch').should('contain.text','$249');
    for(const [name,price] of [['AERIAL PHOTOGRAPHY',149],['PROPERTY VIDEOS',299],['SOCIAL MEDIA REELS',125],['PROPERTY BOUNDARY OVERLAYS',50]]) cy.contains('#jcds-packages-navy .jcds-addon h3',String(name)).closest('article').should('contain.text',`$${price}`);
  });
});
