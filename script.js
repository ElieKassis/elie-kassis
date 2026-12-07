(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var canIO='IntersectionObserver' in window;

/* mark current page in the menu */
var page=document.body.getAttribute('data-page');
document.querySelectorAll('nav ul a[data-page]').forEach(function(a){
if(a.getAttribute('data-page')===page){a.classList.add('active');}
});

/* mobile menu */
var btn=document.querySelector('.menu-btn'),menu=document.querySelector('nav ul');
if(btn&&menu){
btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.innerHTML=o?'&#10005;':'&#9776;';});
}

/* staggered reveal */
document.querySelectorAll('.stagger').forEach(function(g){
Array.prototype.forEach.call(g.querySelectorAll('.reveal'),function(el,i){el.style.setProperty('--d',Math.min(i*0.07,0.8)+'s');});
});
if(canIO&&!reduce){
var io=new IntersectionObserver(function(entries){
entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
},{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
}else{
document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});
}

/* counters */
function countUp(el){
var end=+el.getAttribute('data-count'),suf=el.getAttribute('data-suffix')||'',t0=null,dur=1600;
function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),v=Math.round(end*(1-Math.pow(1-p,3)));el.innerHTML=v+suf;if(p<1)requestAnimationFrame(step);}
requestAnimationFrame(step);
}
if(canIO&&!reduce){
var so=new IntersectionObserver(function(entries){
entries.forEach(function(e){if(e.isIntersecting){countUp(e.target);so.unobserve(e.target);}});
},{threshold:0.6});
document.querySelectorAll('[data-count]').forEach(function(el){el.innerHTML='0'+(el.getAttribute('data-suffix')||'');so.observe(el);});
}

/* typing tagline */
var typed=document.getElementById('typed');
if(!reduce&&typed){
var words=['skills that last.','teams that grow.','systems that scale.','learning that sticks.'];
var w=0,c=words[0].length,del=true;
var tick=function(){
if(del){c--;typed.textContent=words[w].slice(0,c);if(c===0){del=false;w=(w+1)%words.length;}setTimeout(tick,40);}
else{c++;typed.textContent=words[w].slice(0,c);if(c===words[w].length){del=true;setTimeout(tick,2200);}else{setTimeout(tick,75);}}
};
setTimeout(tick,2600);
}

/* scroll effects */
var bar=document.getElementById('progress'),toTop=document.getElementById('top'),tl=document.getElementById('timeline');
function onScroll(){
var h=document.documentElement,y=window.pageYOffset||h.scrollTop,max=h.scrollHeight-h.clientHeight;
if(bar)bar.style.width=(max>0?y/max*100:0)+'%';
if(toTop)toTop.classList.toggle('show',y>600);
if(tl){var r=tl.getBoundingClientRect(),p=(window.innerHeight*0.7-r.top)/r.height;tl.style.setProperty('--line-h',(Math.max(0,Math.min(1,p))*100)+'%');}
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* card glow follows mouse */
document.querySelectorAll('.card').forEach(function(card){
card.addEventListener('mousemove',function(e){var r=card.getBoundingClientRect();card.style.setProperty('--mx',(e.clientX-r.left)+'px');card.style.setProperty('--my',(e.clientY-r.top)+'px');});
});

/* year in footer */
var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
