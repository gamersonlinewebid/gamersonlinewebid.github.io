/* Shared live/refreshing market chart (client-side SVG, textContent-safe). */
(function(){
  'use strict';
  var root=document.getElementById('liveChart');
  if(!root) return;
  var NS='http://www.w3.org/2000/svg';
  var state={series:{}, selected:'BTC', updated:'', live:false};
  var titleEl,statusEl,svgHost,priceEl,tabsEl;

  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=String(txt);return e;}
  function svgEl(tag,attrs){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);return e;}
  function fmt(n){return Number(n).toLocaleString('id-ID',{maximumFractionDigits:2});}
  function fmtDate(d){return String(d||'').slice(5);}
  function buildTabs(){
    if(!tabsEl) return;
    while(tabsEl.firstChild) tabsEl.removeChild(tabsEl.firstChild);
    var order=['BTC','ETH','SOL','XAUUSD','IHSG','BBCA','BBRI','SP500','AAPL','NVDA','MSFT'];
    order.forEach(function(k){
      var s=state.series[k]; if(!s) return;
      var b=el('button','',s.label);
      b.type='button';
      if(k===state.selected) b.className='active';
      b.addEventListener('click',function(){ state.selected=k; buildTabs(); render(); refreshLive(); });
      tabsEl.appendChild(b);
    });
  }
  function render(){
    if(!svgHost) return;
    var s=state.series[state.selected];
    if(!s||!s.points||s.points.length<2){ svgHost.textContent='Data grafik belum tersedia.'; return; }
    var pts=s.points, vals=pts.map(function(p){return p.c;});
    var mn=Math.min.apply(null,vals), mx=Math.max.apply(null,vals);
    var pad=(mx-mn)||Math.max(mx*0.01,1); mn-=pad*0.15; mx+=pad*0.15;
    var W=760,H=250,L=58,R=18,T=22,B=38;
    var iw=W-L-R, ih=H-T-B;
    function X(i){return L+i*iw/(pts.length-1);}
    function Y(v){return T+ih-((v-mn)/(mx-mn))*ih;}
    while(svgHost.firstChild) svgHost.removeChild(svgHost.firstChild);
    var svg=svgEl('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Grafik '+s.label});
    for(var g=0;g<=4;g++){
      var gy=T+g*ih/4;
      svg.appendChild(svgEl('line',{x1:L,y1:gy,x2:W-R,y2:gy,stroke:'#e5e0d5','stroke-width':1}));
      var gv=mx-g*(mx-mn)/4;
      var t=svgEl('text',{x:L-8,y:gy+4,'text-anchor':'end','font-size':11,fill:'#5f5b54'});
      t.textContent=fmt(gv); svg.appendChild(t);
    }
    var line='',area='M '+X(0)+' '+(T+ih);
    pts.forEach(function(p,i){line+=(i?' L ':'M ')+X(i)+' '+Y(p.c);area+=' L '+X(i)+' '+Y(p.c);});
    area+=' L '+X(pts.length-1)+' '+(T+ih)+' Z';
    svg.appendChild(svgEl('path',{d:area,fill:s.color,'fill-opacity':0.12}));
    svg.appendChild(svgEl('path',{d:line,fill:'none',stroke:s.color,'stroke-width':2.5,'stroke-linejoin':'round','stroke-linecap':'round'}));
    pts.forEach(function(p,i){
      var c=svgEl('circle',{cx:X(i),cy:Y(p.c),r:3.5,fill:s.color,stroke:'#fff','stroke-width':1.5});
      var tt=svgEl('title',{}); tt.textContent=p.d+': '+fmt(p.c); c.appendChild(tt); svg.appendChild(c);
      if(i===0||i===pts.length-1||i===Math.floor(pts.length/2)){
        var lt=svgEl('text',{x:X(i),y:H-12,'text-anchor':'middle','font-size':11,fill:'#5f5b54'});
        lt.textContent=fmtDate(p.d); svg.appendChild(lt);
      }
    });
    svgHost.appendChild(svg);
    var last=pts[pts.length-1], first=pts[0];
    var ch=((last.c-first.c)/first.c*100);
    priceEl.textContent=s.label+' · '+fmt(last.c)+' ('+(ch>=0?'+':'')+fmt(ch)+'% · '+first.d+' → '+last.d+')';
    priceEl.style.color=ch>=0?'#15803d':'#b91c1c';
    statusEl.textContent=state.live ? ('Live Binance · diperbarui '+new Date().toLocaleTimeString('id-ID')) : ('Data situs '+state.updated+' · auto-refresh 60 detik (saham/emas bukan tick real-time)');
  }
  function refreshLive(){
    var cur=state.series[state.selected];
    if(!cur||!cur.binance){ state.live=false; render(); return; }
    var sym=cur.binance;
    fetch('https://api.binance.com/api/v3/klines?symbol='+sym+'&interval=1d&limit=7',{cache:'no-store'})
      .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
      .then(function(rows){
        if(!Array.isArray(rows)||rows.length<2) return;
        cur.points=rows.map(function(k){var d=new Date(k[0]);return {d:d.toISOString().slice(0,10),c:Number(k[4])};});
        state.live=true; render();
      }).catch(function(){ state.live=false; render(); });
  }
  function load(){
    fetch('/tech/finance-live.json',{cache:'no-store'})
      .then(function(r){return r.ok?r.json():null;})
      .then(function(d){
        if(!d||!d.series) return;
        state.series=d.series; state.updated=d.updated;
        if(!state.series[state.selected]) state.selected='BTC';
        buildTabs(); refreshLive();
      }).catch(function(){ statusEl.textContent='Grafik gagal dimuat.'; });
  }
  var wrap=el('div','live-chart-box');
  var head=el('div','live-chart-head');
  titleEl=el('strong','','Grafik Pasar Terbaru');
  statusEl=el('span','muted','Memuat…');
  var btn=el('button','','Perbarui'); btn.type='button'; btn.addEventListener('click',function(){load();refreshLive();});
  head.appendChild(titleEl); head.appendChild(statusEl); head.appendChild(btn);
  tabsEl=el('div','live-chart-tabs');
  priceEl=el('p','live-chart-price','');
  svgHost=el('div','live-chart-svg');
  wrap.appendChild(head); wrap.appendChild(tabsEl); wrap.appendChild(priceEl); wrap.appendChild(svgHost);
  while(root.firstChild) root.removeChild(root.firstChild);
  root.appendChild(wrap);
  load();
  setInterval(function(){ load(); },60000);
})();
