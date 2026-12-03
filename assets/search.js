(function(){
  var input=document.getElementById('q'), out=document.getElementById('res'), meta=document.getElementById('count');
  if(!input) return;
  var DATA=null;
  function norm(s){return (s||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase()}
  fetch('data/verses.json').then(function(r){return r.json()}).then(function(d){DATA=d;var q=new URLSearchParams(location.search).get('q');if(q){input.value=q;run()}});
  function run(){
    if(!DATA) return;
    var q=norm(input.value.trim());
    out.innerHTML='';meta.textContent='';
    if(q.length<2){meta.textContent='اكتب كلمتين على الأقل.';return}
    var hits=[];
    DATA.forEach(function(v){ if(norm(v.text).indexOf(q)>-1) hits.push(v); });
    meta.textContent=hits.length?('نتائج: '+hits.length):'مفيش نتائج. جرّب كلمة تانية.';
    hits.slice(0,60).forEach(function(v){
      var a=document.createElement('a');
      a.href='read/'+v.ch+'.html#'+v.n;
      a.innerHTML='<span class="meta">الإصحاح '+v.ch+' · آية '+v.n+'</span><div>'+v.text+'</div>';
      out.appendChild(a);
    });
    if(hits.length>60){var p=document.createElement('p');p.className='score';p.textContent='بنعرض أول ٦٠ نتيجة من '+hits.length+'.';out.appendChild(p)}
  }
  var t=null;
  input.addEventListener('input',function(){clearTimeout(t);t=setTimeout(run,180)});
})();
