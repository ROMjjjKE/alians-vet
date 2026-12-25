(function(){
  'use strict';
  var TEL='+375339178775', VIB='viber://chat?number=%2B375339178775', TG='https://t.me/+375339178775';
  var PH='+375 (33) 917-87-75';

  /* мобильное меню */
  var dr=document.querySelector('[data-drawer]');
  if(dr){
    var opener=null;
    var focusables=function(){return dr.querySelectorAll('a[href],button:not([disabled])');};
    var open=function(btn){
      opener=btn; dr.hidden=false; document.body.style.overflow='hidden';
      var f=focusables(); if(f.length)f[0].focus();
      document.addEventListener('keydown',onKey);
    };
    var close=function(){
      dr.hidden=true; document.body.style.overflow='';
      document.removeEventListener('keydown',onKey);
      if(opener&&opener.focus)opener.focus();
    };
    var onKey=function(e){
      if(e.key==='Escape'){close();return;}
      if(e.key!=='Tab')return;
      var f=focusables(); if(!f.length)return;
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    };
    document.querySelectorAll('[data-open-drawer]').forEach(function(b){
      b.addEventListener('click',function(){open(b);});
    });
    dr.querySelectorAll('[data-close-drawer]').forEach(function(b){
      b.addEventListener('click',close);
    });
  }

  /* вопросы */
  document.querySelectorAll('[data-qa]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var on=btn.getAttribute('aria-expanded')==='true';
      btn.setAttribute('aria-expanded',on?'false':'true');
      var a=btn.parentNode.querySelector('.qa__a');
      if(a){if(on){a.hidden=true;}else{a.hidden=false;}}
    });
  });

  /* клиники */
  var cbtns=document.querySelectorAll('[data-clinic]');
  if(cbtns.length){
    var pick=function(key){
      cbtns.forEach(function(b){
        var on=b.getAttribute('data-clinic')===key;
        b.setAttribute('aria-pressed',on?'true':'false');
      });
      document.querySelectorAll('[data-panel]').forEach(function(p){
        p.hidden=p.getAttribute('data-panel')!==key;
      });
      document.querySelectorAll('[data-pin]').forEach(function(g){
        g.classList.toggle('is-on',g.getAttribute('data-pin')===key);
      });
    };
    cbtns.forEach(function(b){
      b.addEventListener('click',function(){pick(b.getAttribute('data-clinic'));});
    });
    pick(cbtns[0].getAttribute('data-clinic'));
  }

  /* форма */
  document.querySelectorAll('[data-form]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var d=new FormData(f), g=function(k){return (d.get(k)||'').toString().trim();};
      var txt='Заявка в клинику «Альянс»\n'
        +'Имя: '+(g('name')||'—')+'\n'
        +'Телефон: '+(g('tel')||'—')+'\n'
        +'Клиника: '+(g('city')||'любая')+'\n'
        +'Питомец: '+(g('pet')||'—')+'\n'
        +'Что нужно: '+(g('msg')||'—');
      var ok=f.querySelector('[data-ok]');
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(function(){
          if(ok){ok.textContent='Текст заявки скопирован. Вставьте его в Viber или Telegram — откроем чат и подтвердим время.';ok.setAttribute('data-on','');}
        }).catch(function(){fallback();});
      }else{fallback();}
      function fallback(){
        if(ok){ok.textContent='Позвоните по телефону '+PH+' или напишите в Viber — так быстрее всего.';ok.setAttribute('data-on','');}
      }
    });
  });
})();
