// SB Sistemas — menu, abas, filtro de cases, janela de contato, animações e interações
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- menu ---------- */
var bg=document.getElementById('bg'),mn=document.getElementById('mn');
bg.onclick=function(){var s=mn.classList.toggle('show');bg.setAttribute('aria-expanded',s);bg.setAttribute('aria-label',s?'Fechar menu':'Abrir menu')};
$('.menu>li>button').forEach(function(b){b.onclick=function(){var li=b.parentNode,o=li.classList.contains('open');$('.menu>li').forEach(function(x){x.classList.remove('open')});if(!o)li.classList.add('open')}});
$('.menu a').forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('show');bg.setAttribute('aria-expanded',false);$('.menu>li').forEach(function(x){x.classList.remove('open')})})});
document.addEventListener('click',function(e){if(!e.target.closest('.menu'))$('.menu>li').forEach(function(x){x.classList.remove('open')})});

/* ---------- título do hero: palavras surgindo uma a uma ---------- */
(function(){
  var h=document.getElementById('h1'),i=0;
  function split(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(part){
          if(!part)return;
          if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));return}
          var s=document.createElement('span');s.className='w';s.style.setProperty('--i',i++);s.textContent=part;frag.appendChild(s);
        });
        node.replaceChild(frag,n);
      }else if(n.nodeType===1){split(n)}
    });
  }
  if(h){h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());split(h)}
})();

/* ---------- rolagem: header, barra de progresso, voltar ao topo, linha do processo ---------- */
var hdr=document.getElementById('top'),prog=document.getElementById('prog'),toTop=document.getElementById('toTop'),ring=document.getElementById('ringFill');
var steps=document.getElementById('steps'),fill=document.getElementById('stepsFill'),stepEls=$('.step');
var ticking=false;
function onScroll(){
  var y=window.scrollY,max=document.documentElement.scrollHeight-window.innerHeight,p=max>0?y/max:0;
  hdr.classList.toggle('scrolled',y>10);
  prog.style.setProperty('--p',p);
  toTop.classList.toggle('show',y>600);
  ring.style.strokeDashoffset=132-132*p;
  if(steps){
    var r=steps.getBoundingClientRect(),vh=window.innerHeight;
    var sp=Math.min(1,Math.max(0,(vh*0.8-r.top)/(vh*0.5)));
    fill.style.setProperty('--p',sp);
    stepEls.forEach(function(s,i){s.classList.toggle('on',sp>0&&sp>=i/(stepEls.length-1)*0.98)});
  }
  ticking=false;
}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
window.addEventListener('resize',onScroll);onScroll();
toTop.onclick=function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})};

/* ---------- menu: destaca a seção visível ---------- */
if('IntersectionObserver' in window){
  var links=$('.menu>li>a');
  var spy=new IntersectionObserver(function(es){es.forEach(function(en){
    if(en.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id)})}
  })},{rootMargin:'-45% 0px -50% 0px'});
  $('main [id]').forEach(function(s){if(s.tagName==='SECTION'||s.classList.contains('hero'))spy.observe(s)});
}

/* ---------- abas com avanço automático ---------- */
var tabs=$('[role=tab]'),tablist=document.getElementById('tabs');
function selectTab(t,focus){
  tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});
  $('.panel').forEach(function(p){p.classList.toggle('on',p.id===t.getAttribute('aria-controls'))});
  if(focus)t.focus();
}
tabs.forEach(function(t,i){
  t.onclick=function(){tablist.classList.remove('auto');selectTab(t)};
  t.addEventListener('keydown',function(e){
    var k=e.key,n=null;
    if(k==='ArrowDown'||k==='ArrowRight')n=tabs[(i+1)%tabs.length];
    if(k==='ArrowUp'||k==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
    if(n){e.preventDefault();tablist.classList.remove('auto');selectTab(n,true)}
  });
});
selectTab(tabs[0]);
tablist.addEventListener('animationend',function(e){
  if(e.animationName!=='tabprog'||!tablist.classList.contains('auto'))return;
  var i=tabs.indexOf(e.target);selectTab(tabs[(i+1)%tabs.length]);
});
if('IntersectionObserver' in window){
  tablist.classList.add('paused');
  new IntersectionObserver(function(es){tablist.classList.toggle('paused',!es[0].isIntersecting)},{threshold:.4}).observe(tablist);
}

/* ---------- filtro de cases com transição ---------- */
var cases=$('.case'),busy;
$('.filters button').forEach(function(b){b.onclick=function(){
  $('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  var f=b.dataset.f;clearTimeout(busy);
  var show=function(){var i=0;cases.forEach(function(c){
    var vis=f==='todos'||c.dataset.s===f;c.classList.remove('out','in-anim');c.hidden=!vis;
    if(vis&&!reduce){void c.offsetWidth;c.style.setProperty('--i',i++);c.classList.add('in-anim')}
  })};
  if(reduce){show();return}
  cases.forEach(function(c){if(!c.hidden)c.classList.add('out')});
  busy=setTimeout(show,220);
}});

/* ---------- FAQ com abertura suave ---------- */
$('details').forEach(function(d){
  var s=d.querySelector('summary'),c=d.querySelector('p');
  s.addEventListener('click',function(e){
    if(reduce||!c.animate)return;
    e.preventDefault();
    if(d.open){
      var h=c.offsetHeight;
      c.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0,marginBottom:'0px'}],{duration:260,easing:'ease-in'}).onfinish=function(){d.open=false};
    }else{
      d.open=true;var h2=c.offsetHeight;
      c.animate([{height:'0px',opacity:0,marginBottom:'0px'},{height:h2+'px',opacity:1}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
  });
});

/* ---------- janela de contato ---------- */
var d=document.getElementById('dlg'),ok=document.getElementById('ok'),send=document.getElementById('send');
$('.open-form').forEach(function(b){b.addEventListener('click',function(){ok.style.display='none';d.showModal()})});
document.getElementById('cl').onclick=function(){d.close()};
d.addEventListener('click',function(e){if(e.target===d)d.close()});
document.getElementById('f').onsubmit=function(e){
  e.preventDefault();var form=this;
  send.classList.add('loading');send.querySelector('.lbl').textContent='Enviando…';
  setTimeout(function(){
    send.classList.remove('loading');send.querySelector('.lbl').textContent='Enviar mensagem';
    ok.style.display='flex';form.reset();
  },reduce?0:1100);
};

/* ---------- ripple nos botões ---------- */
$('.btn').forEach(function(b){b.addEventListener('pointerdown',function(e){
  if(reduce)return;
  var r=b.getBoundingClientRect(),size=Math.max(r.width,r.height)*2,s=document.createElement('span');
  s.className='ripple';s.style.width=s.style.height=size+'px';
  s.style.left=(e.clientX-r.left-size/2)+'px';s.style.top=(e.clientY-r.top-size/2)+'px';
  b.appendChild(s);setTimeout(function(){s.remove()},650);
})});

/* ---------- efeitos de mouse (apenas desktop) ---------- */
if(fine&&!reduce){
  // holofote nos cartões
  $('.spot').forEach(function(el){el.addEventListener('pointermove',function(e){
    var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');
  })});

  // botões magnéticos
  $('.btn.p.lg').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();
      b.style.setProperty('--tx',((e.clientX-r.left-r.width/2)*.18)+'px');b.style.setProperty('--ty',((e.clientY-r.top-r.height/2)*.3)+'px')});
    b.addEventListener('pointerleave',function(){b.style.setProperty('--tx','0px');b.style.setProperty('--ty','0px')});
  });

  // hero: painel 3D, cartões em paralaxe e brilho seguindo o cursor
  var hero=document.getElementById('inicio'),mock=document.querySelector('.mock'),s1=document.querySelector('.s1'),s2=document.querySelector('.s2');
  hero.addEventListener('pointermove',function(e){
    var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    hero.style.setProperty('--gx',(e.clientX-r.left)+'px');hero.style.setProperty('--gy',(e.clientY-r.top)+'px');
    mock.style.setProperty('--ry',(-8+x*12)+'deg');mock.style.setProperty('--rx',(4-y*10)+'deg');
    s1.style.setProperty('--px',(x*-22)+'px');s1.style.setProperty('--py',(y*-16)+'px');
    s2.style.setProperty('--px',(x*18)+'px');s2.style.setProperty('--py',(y*14)+'px');
  });
  hero.addEventListener('pointerleave',function(){
    mock.style.removeProperty('--ry');mock.style.removeProperty('--rx');
    [s1,s2].forEach(function(s){s.style.setProperty('--px','0px');s.style.setProperty('--py','0px')});
  });

  // CTA: brilho acompanha o mouse
  var cta=document.getElementById('ctaBox');
  cta.addEventListener('pointermove',function(e){var r=cta.getBoundingClientRect();
    cta.style.setProperty('--cx',((e.clientX-r.left)-(r.width-90))*.35+'px');cta.style.setProperty('--cy',((e.clientY-r.top)-30)*.35+'px')});
  cta.addEventListener('pointerleave',function(){cta.style.setProperty('--cx','0px');cta.style.setProperty('--cy','0px')});
}

/* ---------- animação de entrada ao rolar ---------- */
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  $('.reveal').forEach(function(el){
    var sib=$('.reveal',el.parentNode).filter(function(x){return x.parentNode===el.parentNode});
    el.style.transitionDelay=(Math.max(0,sib.indexOf(el))%3)*90+'ms';io.observe(el);
  });
}else{$('.reveal').forEach(function(el){el.classList.add('in')})}
