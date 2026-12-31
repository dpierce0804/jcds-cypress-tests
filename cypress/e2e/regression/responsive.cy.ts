import { pages, visitPage, visitShop } from '../../support/site';
function verifyLayout(root: string) {
  cy.get(root).should('be.visible');
  cy.document().should(doc=>expect(doc.documentElement.scrollWidth,'horizontal document overflow').to.be.at.most(doc.documentElement.clientWidth+2));
  cy.get(root).then($root=>{
    const images=$root.find('img:visible').toArray();
    for(const img of images) cy.wrap(img).scrollIntoView().should($img=> {const node=$img[0] as HTMLImageElement; expect(node.complete && node.naturalWidth>0, node.getAttribute('alt') || node.src).to.eq(true);});
  });
}
describe('Responsive layouts and visible image loading',()=>{
  for(const [width,height] of [[1440,1000],[768,1024],[390,844]]) {
    for(const page of pages) it(`${page.path} at ${width}px`,()=>{cy.viewport(width,height);visitPage(page.path);verifyLayout(page.path==='/' || page.path==='/services'?'main':page.root);});
    it(`storefront at ${width}px`,()=>{cy.viewport(width,height);visitShop();verifyLayout('#jcds-gifts');});
  }
});
