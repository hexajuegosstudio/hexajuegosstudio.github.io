/* Navidad en la colmena: se activa sola del 1 de diciembre al 7 de enero.
   Para probarla fuera de fecha: agrega ?navidad=1 a la dirección. Solo usa transform y opacity. */
(function(){
  var d=new Date(),m=d.getMonth(),day=d.getDate(),q=location.search;
  var on=(m===11)||(m===0&&day<=7);
  if(/[?&]navidad=1/.test(q))on=true;if(/[?&]navidad=0/.test(q))on=false;
  if(!on)return;
  var H=document.documentElement;H.classList.add('xmas');
  var C=['#E8412C','#FFC93C','#3E9A5F','#5BB8F0'];
  function lights(){[].forEach.call(document.querySelectorAll('.lights'),function(el){
    var w=el.offsetWidth,k=Math.ceil(w/46),o='';
    for(var j=0;j<k;j++)o+='<b style="--x:'+(j*46+17.5)+'px;--c:'+C[j%4]+';--r:'+(j%2?-8:8)+'deg;--dl:-'+(j%4*.6).toFixed(1)+'s"></b>';
    el.innerHTML=o;});}
  function start(){
    var top=document.querySelector('header.top');
    if(top&&!top.querySelector('.lights')){var g=document.createElement('div');g.className='lights hdr';g.setAttribute('aria-hidden','true');top.appendChild(g);}
    lights();
    var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!rm&&!document.getElementById('snow')){
      var sn=document.createElement('div');sn.className='snow';sn.id='snow';sn.setAttribute('aria-hidden','true');
      var n=innerWidth<700?16:28,h='';
      for(var i=0;i<n;i++)h+='<i style="--x:'+(Math.random()*100).toFixed(1)+'%;--s:'+(3+Math.random()*5).toFixed(1)+'px;--o:'+(.55+Math.random()*.4).toFixed(2)+';--d:'+(9+Math.random()*9).toFixed(1)+'s;--dl:-'+(Math.random()*18).toFixed(1)+'s;--dx:'+((Math.random()-.5)*80).toFixed(0)+'px"></i>';
      sn.innerHTML=h;document.body.appendChild(sn);}
    [].forEach.call(document.querySelectorAll('img[data-xm]'),function(im){im.src=im.getAttribute('data-xm');});
    var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(lights,200);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
