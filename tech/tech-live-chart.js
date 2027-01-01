/* Four separate live market dropdowns (crypto / gold & commodities / IDX / global) — client-side SVG/bar, textContent-safe. */
(function(){
  'use strict';
  var root=document.getElementById('liveChart');
  if(!root) return;
  var NS='http://www.w3.org/2000/svg';
  var BLACKLIST=/^(USDC|FDUSD|TUSD|DAI|USDP|USD1|BUSD|PAX|USDE|PYUSD|EUR|GBP|BRL|TRY|AEUR|USDS|LUSD|FRAX|CRVUSD|GHO)/;
  var state={series:{},market:{idx:[],us:[]},crypto:[],sel:{crypto:'BTCUSDT',gold:'XAUUSD',idx:'',us:''},active:'crypto',updated:'',live:false};
  var statusEl,svgHost,priceEl,noteEl,selects={};

  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=String(txt);return e;}
  function svgEl(tag,attrs){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);return e;}
  function fmt(n,d){return (typeof n==='number'&&isFinite(n))?Number(n).toLocaleString('id-ID',{maximumFractionDigits:d===undefined?2:d}):'—';}
  function fp(n){var v=Number(n);return isFinite(v)?fmt(v,v<1?5:(v<10?3:2)):'—';}
  function addOpt(sel,val,label){var o=el('option','',label);o.value=val;sel.appendChild(o);}
  function fillSelect(key,items){
    var s=selects[key]; if(!s) return;
    while(s.firstChild)s.removeChild(s.firstChild);
    items.forEach(function(it){addOpt(s,it.v,it.t);});
    if(state.sel[key]) s.value=state.sel[key];
    if(!s.value&&items.length){s.value=items[0].v;state.sel[key]=items[0].v;}
  }
  function current(){
    var k=state.active, key=state.sel[k];
    if(k==='crypto'){
      var c=state.crypto.filter(function(x){return x.s===key;})[0];
      return {kind:'crypto',label:key.replace('USDT','')+'/USDT',sym:key,obj:c};
    }
    if(k==='gold'){
      var s=state.series[key];
      return {kind:'series',label:s?s.label:key,series:s,key:key};
    }
    if(k==='idx'){
      var o=state.market.idx.filter(function(x){return x.symbol===key;})[0];
      if(!o) return null;
      return {kind:'stock',label:o.symbol+' (IDX)',market:'IDX',obj:o,series:state.series[o.symbol+'.JK']};
    }
    if(k==='us'){
      var u=state.market.us.filter(function(x){return x.symbol===key;})[0];
      if(!u) return null;
      return {kind:'stock',label:u.symbol+' (AS)',market:'US',obj:u,series:state.series[u.symbol]};
    }
    return null;
  }
  function drawLine(points,color,label){
    var vals=points.map(function(p){return p.c;});
    var mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals);
    var pad=(mx-mn)||Math.max(mx*0.01,1);mn-=pad*0.15;mx+=pad*0.15;
    var W=760,H=240,L=64,R=18,T=18,B=34,iw=W-L-R,ih=H-T-B;
    function X(i){return L+i*iw/(points.length-1);}
    function Y(v){return T+ih-((v-mn)/(mx-mn))*ih;}
    while(svgHost.firstChild)svgHost.removeChild(svgHost.firstChild);
    var svg=svgEl('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Grafik '+label});
    for(var g=0;g<=4;g++){
      var gy=T+g*ih/4;
      svg.appendChild(svgEl('line',{x1:L,y1:gy,x2:W-R,y2:gy,stroke:'#e5e0d5','stroke-width':1}));
      var t=svgEl('text',{x:L-8,y:gy+4,'text-anchor':'end','font-size':11,fill:'#5f5b54'});
      t.textContent=fp(mx-g*(mx-mn)/4);svg.appendChild(t);
    }
    var line='',area='M '+X(0)+' '+(T+ih);
    points.forEach(function(p,i){line+=(i?' L ':'M ')+X(i)+' '+Y(p.c);area+=' L '+X(i)+' '+Y(p.c);});
    area+=' L '+X(points.length-1)+' '+(T+ih)+' Z';
    svg.appendChild(svgEl('path',{d:area,fill:color,'fill-opacity':0.12}));
    svg.appendChild(svgEl('path',{d:line,fill:'none',stroke:color,'stroke-width':2.5,'stroke-linejoin':'round','stroke-linecap':'round'}));
    points.forEach(function(p,i){
      var c=svgEl('circle',{cx:X(i),cy:Y(p.c),r:3.5,fill:color,stroke:'#fff','stroke-width':1.5});
      var tt=svgEl('title',{});tt.textContent=p.d+': '+fp(p.c);c.appendChild(tt);svg.appendChild(c);
      if(i===0||i===points.length-1||i===Math.floor(points.length/2)){
        var lt=svgEl('text',{x:X(i),y:H-10,'text-anchor':'middle','font-size':11,fill:'#5f5b54'});
        lt.textContent=String(p.d).slice(5);svg.appendChild(lt);
      }
    });
    svgHost.appendChild(svg);
    var ch=(points[points.length-1].c-points[0].c)/points[0].c*100;
    priceEl.textContent=label+' · '+fp(points[points.length-1].c)+' ('+(ch>=0?'+':'')+fmt(ch)+'% · '+points[0].d+' → '+points[points.length-1].d+')';
    priceEl.style.color=ch>=0?'#15803d':'#b91c1c';
  }
  function drawBars(rows,label){
    while(svgHost.firstChild)svgHost.removeChild(svgHost.firstChild);
    var mx=Math.max.apply(null,rows.map(function(r){return Math.abs(r.v);}))||1;
    rows.forEach(function(r){
      var ln=el('div','mkt-bar');ln.appendChild(el('span','mkt-bar-label',r.k));
      var tr=el('div','mkt-bar-track'),fl=el('div','mkt-bar-fill');
      fl.style.width=(Math.abs(r.v)/mx*100)+'%';fl.style.background=r.c||'#b91c1c';tr.appendChild(fl);ln.appendChild(tr);
      ln.appendChild(el('span','mkt-bar-val',r.txt));svgHost.appendChild(ln);
    });
    priceEl.textContent=label;priceEl.style.color='#111';
  }
  function render(){
    var it=current();if(!it)return;
    Object.keys(selects).forEach(function(k){var w=selects[k].parentNode;if(w)w.className='live-chart-field'+(k===state.active?' active':'');});
    if(it.kind==='crypto'&&state.series[it.sym]){
      drawLine(state.series[it.sym].points,'#ea580c',it.label);
      statusEl.textContent='Live Binance · '+new Date().toLocaleTimeString('id-ID');
      noteEl.textContent='Harga & grafik 7 hari langsung dari Binance publik (USDT). Crypto volatil 24/7; bukan saran investasi.';
      return;
    }
    if(it.series&&it.series.points&&it.series.points.length>=2){
      drawLine(it.series.points,it.series.color||'#ca8a04',it.label);
      statusEl.textContent='Data Yahoo Finance via situs · '+state.updated+' · auto-refresh 60 detik (bukan tick real-time)';
      noteEl.textContent='Grafik 7 hari penutupan. Emas/komoditas dipengaruhi suku bunga riil, dolar, dan geopolitik; bukan saran investasi.';
      return;
    }
    if(it.kind==='stock'&&it.obj){
      var o=it.obj,rows=[{k:'Harga terakhir',v:o.price,txt:fmt(o.price),c:'#0f766e'},
        {k:'Perubahan harian',v:Math.abs(o.changePct||0),txt:(o.changePct>0?'+':'')+fmt(o.changePct)+'%',c:o.changePct>=0?'#16a34a':'#dc2626'}];
      if(o.per||o.pe)rows.push({k:'PER / PE',v:o.per||o.pe,txt:fmt(o.per||o.pe),c:'#2563eb'});
      if(o.roe)rows.push({k:'ROE (%)',v:o.roe,txt:fmt(o.roe)+'%',c:'#7c3aed'});
      if(o.pbv||o.pb)rows.push({k:'PBV / PB',v:o.pbv||o.pb,txt:fmt(o.pbv||o.pb),c:'#d97706'});
      if(o.divYield)rows.push({k:'Dividend yield',v:o.divYield,txt:fmt(o.divYield)+'%',c:'#0891b2'});
      drawBars(rows,it.label+' · '+(o.name?o.name+' · ':'')+(o.sector?o.sector+' · ':'')+'data 30–31 Des 2026');
      statusEl.textContent='Grafik perbandingan data terverifikasi · histori 7 hari belum tersedia untuk emiten ini';
      noteEl.textContent='Bagian dari '+(state.market[it.market==='IDX'?'idx':'us'].length)+' saham '+(it.market==='IDX'?'IDX':'AS')+' di papan. Bukan saran investasi.';
    }
  }
  function refreshLive(){
    var it=current();
    if(!it||it.kind!=='crypto'){state.live=false;render();return;}
    fetch('https://api.binance.com/api/v3/klines?symbol='+it.sym+'&interval=1d&limit=7',{cache:'no-store'})
      .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
      .then(function(rows){
        if(!Array.isArray(rows)||rows.length<2)return;
        state.series[it.sym]={color:'#ea580c',points:rows.map(function(k){return {d:new Date(k[0]).toISOString().slice(0,10),c:Number(k[4])};})};
        render();
      }).catch(function(){render();});
  }
  function loadCryptoList(){
    fetch('https://api.binance.com/api/v3/ticker/24hr',{cache:'no-store'})
      .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
      .then(function(list){
        var rows=list.filter(function(x){
          if(x.symbol.slice(-4)!=='USDT')return false;
          var base=x.symbol.slice(0,-4);
          if(BLACKLIST.test(base))return false;
          if(/(UP|DOWN|BULL|BEAR)$/.test(base))return false;
          return Number(x.quoteVolume)>100000;
        }).sort(function(a,b){return Number(b.quoteVolume)-Number(a.quoteVolume);}).slice(0,500);
        state.crypto=rows.map(function(x){return {s:x.symbol,c:Number(x.lastPrice),p:Number(x.priceChangePercent),v:Number(x.quoteVolume)};});
        fillSelect('crypto',state.crypto.map(function(x){return {v:x.s,t:x.s.replace('USDT','')+'/USDT · '+fp(x.c)+' ('+(x.p>=0?'+':'')+fmt(x.p,2)+'%)'};}));
        if(state.active==='crypto')render();
      }).catch(function(){});
  }
  function load(){
    Promise.all([
      fetch('/tech/finance-live.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}),
      fetch('/tech/finance-market.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;})
    ]).then(function(res){
      if(res[0]&&res[0].series){state.series=res[0].series;state.updated=res[0].updated;}
      if(res[1]){state.market.idx=res[1].idx||[];state.market.us=res[1].us||[];}
      var goldKeys=['XAUUSD','XAGUSD','COPPER','PLATINUM','WTI','BRENT','NATGAS'];
      fillSelect('gold',goldKeys.filter(function(k){return state.series[k];}).map(function(k){return {v:k,t:state.series[k].label};}));
      fillSelect('idx',state.market.idx.map(function(x){return {v:x.symbol,t:x.symbol+(x.name?' — '+x.name.slice(0,38):'')};}));
      fillSelect('us',state.market.us.map(function(x){return {v:x.symbol,t:x.symbol};}));
      render();refreshLive();loadCryptoList();
    }).catch(function(){statusEl.textContent='Gagal memuat data grafik.';});
  }
  var wrap=el('div','live-chart-box');
  var head=el('div','live-chart-head');
  head.appendChild(el('strong','','Grafik Pasar Terbaru · Pilih Aset'));
  statusEl=el('span','muted','Memuat…');head.appendChild(statusEl);
  var btn=el('button','','Perbarui');btn.type='button';btn.addEventListener('click',function(){load();refreshLive();loadCryptoList();});head.appendChild(btn);
  var grid=el('div','live-chart-grid');
  [['crypto','Crypto (Binance live)'],['gold','Emas & Komoditas'],['idx','Saham Lokal (IDX)'],['us','Saham Internasional']].forEach(function(def){
    var box=el('div','live-chart-field');
    box.appendChild(el('label','',def[1]));
    var s=el('select');s.setAttribute('aria-label',def[1]);
    s.addEventListener('change',function(){state.active=def[0];state.sel[def[0]]=s.value;render();refreshLive();});
    box.appendChild(s);selects[def[0]]=s;grid.appendChild(box);
  });
  priceEl=el('p','live-chart-price','');
  svgHost=el('div','live-chart-svg');
  noteEl=el('p','muted','');
  wrap.appendChild(head);wrap.appendChild(grid);wrap.appendChild(priceEl);wrap.appendChild(svgHost);wrap.appendChild(noteEl);
  while(root.firstChild)root.removeChild(root.firstChild);
  root.appendChild(wrap);
  load();
  setInterval(function(){loadCryptoList();refreshLive();},60000);
})();
