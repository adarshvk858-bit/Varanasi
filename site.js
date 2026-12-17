'use strict';
const $=q=>document.querySelector(q),$$=q=>document.querySelectorAll(q);
const kn=document.documentElement.lang==='kn';
const wapp='https://wa.me/919281443321?text=';
const menu=$('.menu'),nav=$('#nav'),toggle=$('.sound');
function setMenu(value){
  menu.setAttribute('aria-expanded',String(value));nav.classList.toggle('open',value);
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
document.addEventListener('click',event=>{if(!menu.contains(event.target))setMenu(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
$('.lang').onclick=function(){if(location.hash)this.hash=location.hash;};
let audio,on=false;
function audioState(value){on=value;toggle.setAttribute('aria-pressed',String(value));try{sessionStorage.setItem('sound',value?'1':'0')}catch{}}
try{audioState(sessionStorage.getItem('sound')==='1')}catch{}
window.addEventListener('site-sound',e=>audioState(e.detail));
function ring(notes){
 if(!on||!window.AudioContext)return;
 try{
 audio??=new AudioContext();
 if(audio.state==='suspended')audio.resume().catch(()=>{});
 notes.forEach((hz,index)=>{
  const time=audio.currentTime+index*.073;
  for(const [r,vol,d] of [[1,.058,.34],[2.002,.014,.19],[3.02,.004,.1]]){
    const osc=audio.createOscillator(),g=audio.createGain();
    osc.frequency.value=hz*r;g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(vol,time+.009);
    g.gain.exponentialRampToValueAtTime(.00001,time+d);osc.connect(g).connect(audio.destination);
    osc.start(time);osc.stop(time+d+.01);
  }
 });
 }catch{}
}
toggle.onclick=()=>{audioState(!on);ring([440,587.33,739.99])};
document.addEventListener('click',e=>{
 const target=e.target.closest('summary,button,a');
 if(!target||target===toggle||target.closest('dialog'))return;
 ring(target.matches('.btn')?[440,659.25]:[target.matches('summary')?493.88:329.63]);
});
const show=()=>document.body.classList.add('arrive');
if(!$('#varanasi-welcome'))show();
const floating=$('.floating');
if(window.IntersectionObserver){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');io.unobserve(e.target)}}),{rootMargin:'0px 0px 75px'});
 $$('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pending');io.observe(el)}});
 const vis=new Set();
 const watch=new IntersectionObserver(entries=>{
  entries.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));
  floating.classList.toggle('hide',vis.size>0);
 });
 [$('.hero'),$('#contact'),$('footer')].forEach(el=>watch.observe(el));
}
const town=$('#town'),map=$('.regionmap');
let state='Karnataka';
function updateSearch(){
 const location=[town.value.trim(),state,'India'].filter(Boolean).join(', ');
 $('#mapSearch input[name=query]').value='Varanasi Thati Bella Coffee '+location;
 $('#verify').href=wapp+encodeURIComponent(kn?'ನಮಸ್ಕಾರ! '+location+' ಬಳಿ ಇರುವ ವಾರಣಾಸಿ ತಾಳೆ ಬೆಲ್ಲದ ಕಾಫಿ ಮಳಿಗೆಯ ವಿಳಾಸ ಕಳುಹಿಸಿ.':'Hi Varanasi! Please share the address of the closest outlet to '+location+'.');
}
$$('[data-state]').forEach(el=>el.onclick=()=>{
 state=el.dataset.state;
 $$('[data-state]').forEach(b=>b.setAttribute('aria-pressed',String(state===b.dataset.state)));
 map.dataset.region=state==='Karnataka'?'ka':'ap';updateSearch();
});
town.oninput=updateSearch;$('#mapSearch').onsubmit=updateSearch;updateSearch();
const lead=$('#lead'),nameField=$('#fullname'),mobile=$('#mobile'),city=$('#city');
for(const el of [nameField,city])el.oninput=()=>el.setCustomValidity(el.value.trim().length>=2?'':kn?'ಕನಿಷ್ಠ ಎರಡು ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಿ.':'Enter at least two characters.');
mobile.addEventListener('paste',e=>{
 const n=e.clipboardData.getData('text').replace(/\D/g,'').replace(/^91(?=\d{10}$)/,'');
 if(/^[6-9]\d{9}$/.test(n)){e.preventDefault();mobile.value=n;}
});
lead.onsubmit=e=>{
 e.preventDefault();nameField.oninput();city.oninput();if(!lead.reportValidity())return;
 const info=[nameField.value.trim(),'+91 '+mobile.value,city.value.trim()];
 const msg=kn?'ನಮಸ್ಕಾರ! ವಾರಣಾಸಿ ಕಾಫಿ ಫ್ರಾಂಚೈಸಿ ಬಗ್ಗೆ ತಿಳಿಯಲು ಬಯಸುತ್ತೇನೆ. ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ.\nಹೆಸರು: '+info[0]+'\nಮೊಬೈಲ್: '+info[1]+'\nಊರು: '+info[2]:'Hello Varanasi! Please call me about a coffee franchise.\nName: '+info[0]+'\nMobile: '+info[1]+'\nPreferred location: '+info[2];
 window.open(wapp+encodeURIComponent(msg),'_blank','noopener,noreferrer');
};
