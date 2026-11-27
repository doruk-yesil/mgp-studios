import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const config=JSON.parse(fs.readFileSync(path.join(root,'site.config.json'),'utf8'));
const locales=Object.fromEntries(config.languages.map(l=>[l.id,JSON.parse(fs.readFileSync(path.join(root,'locales',l.id+'.json'),'utf8'))]));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function shape(value){if(Array.isArray(value))return value.map(shape);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(k=>[k,shape(value[k])]));return typeof value;}
for(const [lang,data] of Object.entries(locales)){if(JSON.stringify(shape(data))!==JSON.stringify(shape(locales.tr)))throw Error('Translation structure mismatch: '+lang);}
const output=(lang,route)=>(lang==='tr'?'':lang+'/')+route;
function relative(from,to){return path.posix.relative(path.posix.dirname(from),to)||'index.html';}
function interpolate(text,values){return text.replace(/\{(\w+)\}/g,(_,key)=>{if(!(key in values))throw Error('Missing parameter: '+key);return values[key];});}
for(const {id:lang} of config.languages){
 const d=locales[lang];
 const appData=id=>d.apps[id];
 function layout(title,body,route){
  const current=output(lang,route),url=target=>relative(current,target);
  const languageNav=config.languages.map(l=>`<a href="${url(output(l.id,route))}" lang="${l.id}" hreflang="${l.id}" data-language="${l.id}" ${l.id===lang?'aria-current="true"':''} aria-label="${esc(l.label)}">${esc(l.short)}</a>`).join('');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(d.site.description)}"><meta name="theme-color" content="#101113"><title>${esc(title)} · ${esc(config.brand)}</title>${config.languages.map(l=>`<link rel="alternate" hreflang="${l.id}" href="${url(output(l.id,route))}">`).join('')}<link rel="icon" href="${url('assets/favicon.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${url('styles.css')}"><script defer src="${url('language.js')}"></script></head><body><div class="wrap"><header class="topbar"><a class="brand" href="${url(output(lang,'index.html'))}" aria-label="${esc(d.site.homeLabel)}"><span class="monogram" aria-hidden="true"><span>M</span><span>G</span><span>P</span></span><span>${esc(config.brandSuffix)}</span></a><div class="header-actions"><nav class="language-switch" aria-label="${esc(d.site.language)}">${languageNav}</nav><a class="contact-link" href="mailto:${esc(config.email)}">${esc(d.site.contact)}</a></div></header><main>${body}</main><footer><span>${esc(d.site.copyright)}</span><a href="mailto:${esc(config.email)}">${esc(config.email)}</a></footer><p class="meta">${esc(d.site.hosting)} <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">${esc(d.site.hostingLink)}</a></p></div></body></html>`;
 }
 function write(route,title,body){const dest=path.join(root,output(lang,route));fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,layout(title,body,route));}
 const mail=`<a href="mailto:${esc(config.email)}">${esc(config.email)}</a>`;
 const formatted=(text,app)=>interpolate(esc(text),{app:esc(app),email:mail});
 write('index.html',d.home.title,`<div class="intro"><p class="eyebrow">${esc(config.brand)}</p><h1>${esc(d.home.heading)}</h1><p>${esc(d.home.description)}</p></div><div class="grid">${config.apps.map(a=>`<a class="app-card" href="apps/${a.id}/"><div class="art ${a.art}"><img src="${lang==='tr'?'':'../'}assets/${a.id}.png" alt="" width="136" height="136"></div><div class="card-body"><h2>${esc(appData(a.id).name)}</h2><p>${esc(appData(a.id).kind)}</p><div class="card-end"><span>${esc(d.home.cardLink)}</span><span aria-hidden="true">↗</span></div></div></a>`).join('')}</div>`);
 for(const app of config.apps){
  const a=appData(app.id),base='apps/'+app.id+'/';
  const head=`<a class="back" href="../../index.html">${esc(d.navigation.allApps)}</a><div class="app-heading"><img src="${lang==='tr'?'../../':'../../../'}assets/${app.id}.png" width="100" height="100" alt=""><div><h1>${esc(a.name)}</h1><p>${esc(a.kind)}</p></div></div>`;
  const link=(file,label,hint)=>`<a href="${file}"><span>${esc(label)}</span><span>${esc(hint)}</span></a>`;
  write(base+'index.html',a.name,head+`<div class="links">${link('support.html',d.navigation.support,d.navigation.supportHint)}${link('privacy.html',d.navigation.privacy,app.policyReady?d.navigation.privacyHint:d.navigation.pending)}${app.policyReady?link('terms.html',d.navigation.terms,d.navigation.termsHint):''}</div>`);
  const back=`<a class="back" href="./">${esc(a.name)}</a>`;
  write(base+'support.html',a.name+' — '+d.support.title,`<article class="article">${back}<h1>${esc(d.support.heading)}</h1><p>${formatted(d.support.intro,a.name)}</p><h2>${esc(d.support.bugTitle)}</h2><p>${esc(d.support.bugText)}</p>${app.policyReady?`<h2>${esc(d.support.deleteTitle)}</h2><p>${esc(d.support.deleteText)}</p>`:''}<p><a href="privacy.html">${esc(d.navigation.privacy)}</a></p></article>`);
  if(app.policyReady){
   const policy=d.policies[app.id];
   for(const [file,title,sections] of [['privacy.html',d.navigation.privacy,policy.privacySections],['terms.html',d.navigation.terms,policy.termsSections]]){
    write(base+file,a.name+' — '+title,`<article class="article">${back}<h1>${esc(title)}</h1><p class="meta">${esc(interpolate(d.legal.updated,{date:policy.policyDate}))}<br>${esc(interpolate(d.legal.developer,{name:config.publisher}))}</p>${sections.map(s=>`<section><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></section>`).join('')}<p>${mail}</p></article>`);
   }
  }else{
   write(base+'privacy.html',a.name+' — '+d.legal.pendingHeading,`<article class="article">${back}<h1>${esc(d.legal.pendingHeading)}</h1><div class="notice"><p>${formatted(d.legal.pendingText,a.name)}</p></div><p>${formatted(d.legal.contact,a.name)}</p></article>`);
  }
 }
}
console.log('Türkçe ve İngilizce sayfalar dil JSON dosyalarından oluşturuldu.');
