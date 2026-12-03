(function(){
  var b=document.querySelector('.burger'), n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'))})}

  var KF='ss_fav_v1', KN='ss_notes_v1';
  function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
  function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  window.SS={get:get,set:set,KF:KF,KN:KN};

  // chapter page tools
  var groups=document.querySelectorAll('.group[data-key]');
  if(groups.length){
    var favs=get(KF,[]), notes=get(KN,{});
    groups.forEach(function(g){
      var key=g.getAttribute('data-key');
      var fb=g.querySelector('.fav'), nb=g.querySelector('.notebtn'), box=g.querySelector('.note-box');
      var ta=box?box.querySelector('textarea'):null;
      if(fb){
        if(favs.indexOf(key)>-1) fb.setAttribute('aria-pressed','true');
        fb.addEventListener('click',function(){
          var f=get(KF,[]), i=f.indexOf(key);
          if(i>-1){f.splice(i,1);fb.setAttribute('aria-pressed','false')}else{f.push(key);fb.setAttribute('aria-pressed','true')}
          set(KF,f);
        });
      }
      if(nb&&box){
        if(notes[key]){ta.value=notes[key];box.classList.add('open');nb.setAttribute('aria-pressed','true')}
        nb.addEventListener('click',function(){
          box.classList.toggle('open');
          nb.setAttribute('aria-pressed',box.classList.contains('open'));
          if(box.classList.contains('open'))ta.focus();
        });
        var t=null;
        ta.addEventListener('input',function(){
          clearTimeout(t);
          t=setTimeout(function(){var nn=get(KN,{});var v=ta.value.trim();if(v){nn[key]=v}else{delete nn[key]}set(KN,nn)},400);
        });
      }
    });
  }
})();
