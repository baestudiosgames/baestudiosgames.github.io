{
const root=document.documentElement,buttons=[...document.querySelectorAll('.lang button')];
const lang=l=>{root.lang=l;buttons.forEach(b=>b.setAttribute('aria-pressed',b.value===l));document.title=document.body.dataset[l];try{localStorage.setItem('dil',l)}catch{}};
buttons.forEach(b=>b.addEventListener('click',()=>lang(b.value)));
let saved;try{saved=localStorage.getItem('dil')}catch{}
const q=new URLSearchParams(location.search).get('dil');
lang(['tr','en'].includes(q)?q:saved||((navigator.language||'tr').startsWith('tr')?'tr':'en'));
}
