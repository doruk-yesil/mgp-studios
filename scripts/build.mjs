import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mail='<a href="mailto:mgpstudio.contact@gmail.com">mgpstudio.contact@gmail.com</a>';
function layout(title,body,prefix='',description='MGP Studios uygulamaları için destek, gizlilik ve kullanım bilgileri.'){
return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#101113"><title>${esc(title)} · MGP Studios</title><link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${prefix}styles.css"></head><body><div class="wrap"><header class="topbar"><a class="brand" href="${prefix}index.html" aria-label="MGP Studios ana sayfa"><span class="monogram" aria-hidden="true"><span>M</span><span>G</span><span>P</span></span><span>studios</span></a><a href="mailto:mgpstudio.contact@gmail.com">İletişim</a></header><main>${body}</main><footer><span>© 2026 Doruk Yeşil · MGP Studios</span>${mail}</footer><p class="meta">Bu sitede geliştirici tarafından analitik veya reklam çerezi kullanılmaz. Barındırma sağlayıcısı GitHub, güvenlik amacıyla ziyaretçi IP adreslerini kaydeder. <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub gizlilik bildirimi</a></p></div></body></html>`;
}
const apps=[{id:'aramizda-kalsin',name:'Aramızda Kalsın',kind:'Sohbet ve kart oyunu',art:''},{id:'orbit-escape',name:'Orbit Escape',kind:'Uzay ve arcade',art:' orbit'}];
fs.writeFileSync(path.join(root,'index.html'),layout('Uygulamalar',`<div class="intro"><p class="eyebrow">MGP Studios</p><h1>Uygulamalarımız</h1><p>Uygulamanı seç. Destek, gizlilik politikası ve kullanım bilgilerine ulaş.</p></div><div class="grid">${apps.map(a=>`<a class="app-card" href="apps/${a.id}/"><div class="art${a.art}"><img src="assets/${a.id}.png" alt="" width="136" height="136"></div><div class="card-body"><h2>${a.name}</h2><p>${a.kind}</p><div class="card-end"><span>Destek ve bilgiler</span><span aria-hidden="true">↗</span></div></div></a>`).join('')}</div>`));
for(const app of apps){
 const folder=path.join(root,'apps',app.id);
 const head=`<a class="back" href="../../index.html">Tüm uygulamalar</a><div class="app-heading"><img src="../../assets/${app.id}.png" width="100" height="100" alt=""><div><h1>${app.name}</h1><p>${app.kind}</p></div></div>`;
 const ready=app.id==='aramizda-kalsin';
 fs.writeFileSync(path.join(folder,'index.html'),layout(app.name,head+`<div class="links"><a href="support.html"><span>Destek ve iletişim</span><span>Yardım al</span></a><a href="privacy.html"><span>Gizlilik politikası</span><span>${ready?'Verilerin nasıl işlendiği':'Hazırlanıyor'}</span></a>${ready?'<a href="terms.html"><span>Kullanım koşulları</span><span>Katılım ve oyun kuralları</span></a>':''}</div>`,'../../'));
 fs.writeFileSync(path.join(folder,'support.html'),layout(app.name+' — Destek',`<article class="article"><a class="back" href="./">${app.name}</a><h1>Destek ve iletişim</h1><p>${app.name} ile ilgili soruların ve gizlilik taleplerin için ${mail} adresine yazabilirsin.</p><h2>Hata bildirimi</h2><p>Cihaz modelini, işletim sistemi ve uygulama sürümünü, sorunu oluşturan adımları paylaşabilirsin. Ekran görüntülerindeki gerçek isimleri ve özel bilgileri kapat. Kimlik belgeni veya oyun içi itiraflarını göndermene gerek yok.</p>${ready?'<h2>Yerel kayıtları silme</h2><p>Ayarlar → Uygulama verilerini temizle seçeneği oyuncu ve ceza adlarını, oyun ilerlemesini ve ayarları temizler. Aile Dostu moduna dönülür.</p>':''}<p><a href="privacy.html">Gizlilik politikası</a></p></article>`,'../../'));
 if(ready){
 const data=JSON.parse(fs.readFileSync(path.join(folder,'content.json'),'utf8'));
 for(const [file,title,items] of [['privacy.html','Gizlilik politikası',data.privacySections],['terms.html','Kullanım koşulları',data.termsSections]]){
 fs.writeFileSync(path.join(folder,file),layout(app.name+' — '+title,`<article class="article"><a class="back" href="./">${app.name}</a><h1>${title}</h1><p class="meta">Son güncelleme: ${esc(data.policyDate)}<br>Geliştirici: ${esc(data.publisher.name)}</p>${items.map(s=>`<section><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></section>`).join('')}<p>${mail}</p></article>`,'../../'));
 }
 }else{
 fs.writeFileSync(path.join(folder,'privacy.html'),layout(app.name+' — Gizlilik',`<article class="article"><a class="back" href="./">${app.name}</a><h1>Gizlilik bilgileri</h1><div class="notice"><p>Orbit Escape’in yayın sürümüne ait gizlilik politikası hazırlanıyor. Bu sayfa henüz mağaza için tamamlanmış bir politika değildir.</p></div><p>Gizlilikle ilgili soruların için ${mail} adresine yazabilirsin.</p></article>`,'../../'));
 }
}
console.log('Site ve uygulama sayfaları oluşturuldu.');
