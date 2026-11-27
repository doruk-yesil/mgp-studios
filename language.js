// Language choice is optional: static pages remain usable without JavaScript.
const storageKey='mgp-studios.language';
const links=[...document.querySelectorAll('[data-language]')];
for(const link of links){link.addEventListener('click',()=>{try{localStorage.setItem(storageKey,link.dataset.language);}catch{}});}
try{
 const preferred=localStorage.getItem(storageKey);
 const target=links.find(link=>link.dataset.language===preferred);
 if(target&&preferred!==document.documentElement.lang)location.replace(target.href);
}catch{}
