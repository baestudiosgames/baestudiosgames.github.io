{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const lang=l=>{root.lang=l;$$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.value===l));document.title=document.body.dataset[l];try{localStorage.setItem('dil',l)}catch{}};
$$('.lang button').forEach(b=>b.onclick=()=>{lang(b.value);paint?.()});
let saved;try{saved=localStorage.getItem('dil')}catch{}
const q=new URLSearchParams(location.search).get('dil');
let paint;
lang(['tr','en'].includes(q)?q:saved||((navigator.language||'tr').startsWith('tr')?'tr':'en'));
const pick=(list,b)=>list.forEach(x=>x.setAttribute('aria-pressed',x===b));
const cast=$$('.row button');
cast.forEach(b=>b.onclick=()=>{pick(cast,b);$$('.say>div').forEach(d=>d.hidden=d.dataset.id!==b.value)});
const tabs=$$('.tabs button');
tabs.forEach((b,i)=>b.onclick=()=>{pick(tabs,b);$$('.branch .st').forEach((s,k)=>s.classList.toggle('on',k===i));$$('.blurb').forEach((s,k)=>s.hidden=k!==i)});
if($('.till')){
 const R=[
  {w:'berkcan',g:['gum','water'],t:15,p:50,hi:['Üstünü doğru ver kardeşim. Ağır abiyim ama matematiğim hafif.','Count it right, bro. I am tough. My math is not.'],ok:['Eyvallah! Ben kimseye eyvallah etmem ama eyvallah.','Thanks! I thank nobody. But thanks.']},
  {w:'nermin',g:['bread','eggs'],t:87,p:200,hi:['Küsuratı at evladım, küsuratı. Atmıyorsan üstünü ver.','Drop the odd change, dear. No? Then count it out.'],ok:['Maşallah, hesabı kuvvetli. Dayın hep yanlış verirdi.','Well counted, dear. Your uncle always got it wrong.']},
  {w:'palto',g:['lolly','lolly','lolly'],t:36,p:100,hi:['İş toplantım için lolipop aldım. Ben bir yetişkinim.','Lollipops for a business meeting. I am an adult.'],ok:['Teşekkürler meslektaşım. Şşş, aşağıdaki, yürü!','Thank you, colleague. Psst, down there, walk!']},
  {w:'zork',g:['sponge'],t:28,p:50,hi:['Akşam yemeğimi aldım. Ödemeyi insan parasıyla yapıyorum.','I bought dinner. I am paying with human money.'],ok:['Doğru. Gezegenime iyi rapor yazacağım.','Correct. My planet will get a good report.']}];
 let i=0,sum=0,log=[],done=false,msg;
 const en=()=>root.lang==='en'?1:0;
 paint=()=>{const r=R[i];$('.who').src='k_'+r.w+'.webp';$('.goods').replaceChildren(...r.g.map(g=>Object.assign(new Image,{src:'u_'+g+'.webp',alt:''})));
  $('#tot').textContent=r.t+' TL';$('#paid').textContent=r.p+' TL';$('#sum').textContent=sum+' TL';$('.bub').textContent=(msg||r.hi)[en()];
  $('.go').textContent=done?['Sıradaki gelsin','Next customer'][en()]:['Para üstünü ver','Hand over the change'][en()]};
 $$('.money button').forEach(b=>b.onclick=()=>{if(done)return;sum+=+b.value;log.push(+b.value);msg=null;paint()});
 $('#undo').onclick=()=>{if(done||!log.length)return;sum-=log.pop();msg=null;paint()};
 $('.go').onclick=()=>{const r=R[i],n=r.p-r.t;if(done){i=(i+1)%R.length;sum=0;log=[];done=false;msg=null}
  else if(sum===n){done=true;msg=r.ok}else msg=sum<n?['Bu eksik. Bir daha say bakalım.','That is short. Count it again.']:['Fazla verdin! Böyle giderse dükkân batar.','Too much! Keep this up and the shop goes under.'];paint()};
 paint();
}
const go=()=>location.hash&&$(location.hash)?.scrollIntoView();go();
}
