(function(){
  var out=document.getElementById('favlist'); if(!out) return;
  var favs=window.SS.get(window.SS.KF,[]), notes=window.SS.get(window.SS.KN,{});
  if(!favs.length){out.innerHTML='<p class="score">لسه مفيش آيات محفوظة. دوس ♡ جنب أي مجموعة آيات في صفحة القراءة.</p>';return}
  fetch('data/verses.json').then(function(r){return r.json()}).then(function(D){
    var byCh={}; D.forEach(function(v){(byCh[v.ch]=byCh[v.ch]||[]).push(v)});
    favs.forEach(function(key){
      var p=key.split(':'), ch=+p[0], a=+p[1], b=+p[2];
      var vs=(byCh[ch]||[]).filter(function(v){return v.n>=a&&v.n<=b});
      var d=document.createElement('div'); d.className='group';
      var h='<div class="group-top"><span class="group-range">الإصحاح '+ch+' · آيات '+a+'–'+b+'</span><a href="read/'+ch+'.html#'+a+'">افتح</a></div>';
      h+=vs.map(function(v){return '<p class="verse"><b>'+v.n+'</b>'+v.text.replace(/^\d+\s/,'')+'</p>'}).join('');
      if(notes[key]) h+='<div class="needs">ملاحظتك: '+notes[key].replace(/[<>&]/g,'')+'</div>';
      d.innerHTML=h; out.appendChild(d);
    });
  });
})();
