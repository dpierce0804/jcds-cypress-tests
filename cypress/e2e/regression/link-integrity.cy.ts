import { pages, visitPage, visitShop } from '../../support/site';
// Check first-party destinations only; do not open tel/mailto links or invoke external apps.
function auditLinks() {
  cy.get('main a[href], footer a[href], header a[href]').then($links => {
    const origin=new URL(Cypress.config('baseUrl')!).origin; const current=new URL($links[0].ownerDocument.URL); const urls=new Map<string, Set<string>>();
    for(const el of $links.toArray()) {
      const href=el.getAttribute('href')!.trim(); if(!href || href==='#') continue;
      const u=new URL(href,current); if(u.origin!==origin || !/^https?:$/.test(u.protocol)) continue;
      if(u.pathname===current.pathname && u.hash) { const id=decodeURIComponent(u.hash.slice(1)); expect(el.ownerDocument.getElementById(id),`local anchor ${u.hash}`).to.exist; }
      else if(!/\/(cart|checkout|account)(\/|$)/i.test(u.pathname)) { const key=u.pathname+u.search; if(!urls.has(key)) urls.set(key,new Set()); if(u.hash) urls.get(key)!.add(decodeURIComponent(u.hash.slice(1))); }
    }
    for(const [url,fragments] of urls) cy.request({url,failOnStatusCode:false}).then(res=>{ expect(res.status,`GET ${url}`).to.be.within(200,299); if(fragments.size) { const doc=new DOMParser().parseFromString(String(res.body),'text/html'); for(const fragment of fragments) expect(doc.getElementById(fragment),`${url}#${fragment}`).to.exist; } });
  });
}
describe('First-party link integrity', () => {
  for(const page of pages) it(`checks ${page.path}`,()=>{visitPage(page.path);auditLinks();});
  it('checks storefront links',()=>{visitShop();auditLinks();});
});
