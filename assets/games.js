(function(){
  var root=document.getElementById('games'); if(!root) return;
  var D=null;
  fetch('data/verses.json').then(function(r){return r.json()}).then(function(d){D=d;init()});

  function norm(s){return (s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'')}
  function strip(t){return t.replace(/^\d+\s*/,'')}
  function rnd(a){return a[Math.floor(Math.random()*a.length)]}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
  function best(id){var s=window.SS.get('ss_scores',{});return s[id]||0}
  function saveBest(id,v){var s=window.SS.get('ss_scores',{});if(v>(s[id]||0)){s[id]=v;window.SS.set('ss_scores',s)}paintBest()}
  function paintBest(){Array.prototype.forEach.call(document.querySelectorAll('[data-best]'),function(el){el.textContent=best(el.getAttribute('data-best'))})}
  function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

  function init(){paintBest();gameComplete();gameOrder();gameChapter();gameMemory();}

  function gameComplete(){
    var box=document.getElementById('g-complete'); if(!box) return;
    var q=box.querySelector('.q'), opts=box.querySelector('.opts'), fb=box.querySelector('.fb'), sc=box.querySelector('.score');
    var round=0, score=0, TOTAL=8;
    function words(t){return strip(t).split(/\s+/).filter(function(w){return w.length>1})}
    function next(){
      if(round>=TOTAL){
        q.textContent='خلصت! نتيجتك '+score+' من '+TOTAL;
        opts.innerHTML=''; fb.textContent=''; saveBest('complete',score);
        var b=el('button','btn ghost','العب تاني');b.addEventListener('click',function(){round=0;score=0;next()});opts.appendChild(b);return;
      }
      var v=rnd(D), ws=words(v.text);
      var idxs=[]; ws.forEach(function(w,i){ if(norm(w).length>3 && /^[\u0600-\u06FF]/.test(w)) idxs.push(i) });
      if(!idxs.length){round++;return next()}
      var idx=rnd(idxs), answer=ws[idx];
      var others=shuffle(D.filter(function(x){return x!==v})).slice(0,2).map(function(x){
        var w2=words(x.text).filter(function(w){return norm(w).length>3 && /^[\u0600-\u06FF]/.test(w)});
        return w2.length?rnd(w2):'حبيب';
      });
      var masked=ws.slice(); masked[idx]='______';
      q.innerHTML=masked.join(' ')+' <span class="score">(الإصحاح '+v.ch+' : '+v.n+')</span>';
      opts.innerHTML=''; fb.textContent='';
      shuffle([answer].concat(others)).forEach(function(c){
        var b=el('button','opt',c);
        b.addEventListener('click',function(){
          if(b.disabled)return;
          Array.prototype.forEach.call(opts.children,function(x){x.disabled=true});
          if(c===answer){b.classList.add('right');score++;fb.textContent='صحّ'}
          else{b.classList.add('wrong');Array.prototype.forEach.call(opts.children,function(x){if(x.textContent===answer)x.classList.add('right')});fb.textContent='الإجابة: '+answer}
          round++; sc.textContent='النتيجة: '+score+' / '+round;
          setTimeout(next,1100);
        });
        opts.appendChild(b);
      });
      sc.textContent='النتيجة: '+score+' / '+round;
    }
    next();
  }

  function gameOrder(){
    var box=document.getElementById('g-order'); if(!box) return;
    var q=box.querySelector('.q'), opts=box.querySelector('.opts'), fb=box.querySelector('.fb');
    function next(){
      var ch=1+Math.floor(Math.random()*8);
      var all=D.filter(function(v){return v.ch===ch});
      var start=Math.floor(Math.random()*Math.max(1,all.length-4));
      var seq=all.slice(start,start+4);
      if(seq.length<4)return;
      q.innerHTML='رتّب الآيات زي ما هي في الإصحاح '+ch+':';
      opts.innerHTML=''; fb.textContent='';
      var picked=[];
      shuffle(seq.slice()).forEach(function(v){
        var b=el('button','opt',strip(v.text));
        b.addEventListener('click',function(){
          if(b.disabled)return;
          b.disabled=true; b.style.opacity=.45; picked.push(v);
          if(picked.length===4){
            var ok=picked.every(function(x,i){return x.n===seq[i].n});
            fb.textContent=ok?'ترتيب صحّ':'الترتيب الصح: '+seq.map(function(x){return x.n}).join(' ← ');
            saveBest('order',best('order')+(ok?1:0));
            var again=el('button','btn ghost','واحدة تانية');again.addEventListener('click',next);opts.appendChild(again);
          }
        });
        opts.appendChild(b);
      });
    }
    next();
  }

  function gameChapter(){
    var box=document.getElementById('g-chapter'); if(!box) return;
    var q=box.querySelector('.q'), opts=box.querySelector('.opts'), fb=box.querySelector('.fb'), sc=box.querySelector('.score');
    var score=0, round=0, TOTAL=8;
    function next(){
      if(round>=TOTAL){
        q.textContent='خلصت! نتيجتك '+score+' من '+TOTAL; opts.innerHTML=''; fb.textContent='';
        saveBest('chapter',score);
        var b=el('button','btn ghost','العب تاني');b.addEventListener('click',function(){score=0;round=0;next()});opts.appendChild(b);return;
      }
      var v=rnd(D);
      var wrongs=shuffle([1,2,3,4,5,6,7,8].filter(function(c){return c!==v.ch})).slice(0,3);
      q.innerHTML=strip(v.text)+' <span class="score">(آية '+v.n+')</span>';
      opts.innerHTML=''; fb.textContent='';
      shuffle([v.ch].concat(wrongs)).forEach(function(c){
        var b=el('button','opt','الإصحاح '+c);
        b.addEventListener('click',function(){
          Array.prototype.forEach.call(opts.children,function(x){x.disabled=true});
          if(c===v.ch){b.classList.add('right');score++}
          else{b.classList.add('wrong');Array.prototype.forEach.call(opts.children,function(x){if(x.textContent==='الإصحاح '+v.ch)x.classList.add('right')})}
          round++; sc.textContent='النتيجة: '+score+' / '+round;
          setTimeout(next,1000);
        });
        opts.appendChild(b);
      });
      sc.textContent='النتيجة: '+score+' / '+round;
    }
    next();
  }

  function gameMemory(){
    var box=document.getElementById('g-memory'); if(!box) return;
    var grid=box.querySelector('.opts'), fb=box.querySelector('.fb');
    var moves=0, open=[], lock=false, matched=0;
    function deal(){
      grid.innerHTML=''; fb.textContent=''; moves=0; open=[]; matched=0; lock=false;
      var picks=shuffle(D.slice()).slice(0,6);
      var cards=[];
      picks.forEach(function(v){
        cards.push({id:v.ch+':'+v.n,txt:strip(v.text).slice(0,90)+'…'});
        cards.push({id:v.ch+':'+v.n,txt:'الإصحاح '+v.ch+' : '+v.n});
      });
      shuffle(cards).forEach(function(c,i){
        var b=el('button','opt','•••');
        b.style.minHeight='72px';
        b.addEventListener('click',function(){
          if(lock||b.classList.contains('right')||b.classList.contains('sel'))return;
          b.classList.add('sel'); b.textContent=c.txt; open.push({b:b,c:c,i:i});
          if(open.length===2){
            moves++;
            var a=open[0],z=open[1];
            if(a.c.id===z.c.id && a.i!==z.i){
              a.b.classList.remove('sel');z.b.classList.remove('sel');
              a.b.classList.add('right');z.b.classList.add('right');matched++;open=[];
              if(matched===6){fb.textContent='خلصت في '+moves+' حركة.';saveBest('memory',Math.max(0,100-moves*4))}
            }else{
              lock=true;
              setTimeout(function(){a.b.classList.remove('sel');z.b.classList.remove('sel');a.b.textContent='•••';z.b.textContent='•••';open=[];lock=false},700);
            }
          }
        });
        grid.appendChild(b);
      });
    }
    var again=el('button','btn ghost','وزّع من جديد');
    again.addEventListener('click',deal);
    box.appendChild(again);
    deal();
  }
})();
