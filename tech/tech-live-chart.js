/* Shared live market chart with full grouped dropdown (client-side SVG/bar, textContent-safe). */
(function(){
  'use strict';
  var root=document.getElementById('liveChart');
  if(!root) return;
  var NS='http://www.w3.org/2000/svg';
  var CRYPTO={'BTC':'BTCUSDT','ETH':'ETHUSDT','SOL':'SOLUSDT','BNB':'BNBUSDT','XRP':'XRPUSDT','ADA':'ADAUSDT','DOGE':'DOGEUSDT','AVAX':'AVAXUSDT','LINK':'LINKUSDT','DOT':'DOTUSDT'};
  var state={series:{},market:{idx:[],us:[]},selected:'BTC',updated:'',live:false};
  var statusEl,svgHost,priceEl,selectEl,noteEl;

  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=String(txt);return e;}
  function svgEl(tag,attrs){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);return e;}
  function fmt(n,d){return (typeof n==='number'&&isFinite(n))?Number(n).toLocaleString('id-ID',{maximumFractionDigits:d===undefined?2:d}):'—';}

  function buildSelect(){
    if(!selectEl) return;
    while(selectEl.firstChild) selectEl.removeChild(selectEl.firstChild);
    function group(name,items){
      var og=el('optgroup'); og.label=name;
      items.forEach(function(it){
        var o=el('option','',it.label); o.value=it.key;
        if(it.key===state.selected) o.selected=true;
        og.appendChild(o);
      });
      selectEl.appendChild(og);
    }
    group('Crypto (10 · live Binance)',Object.keys(CRYPTO).map(function(k){return {key:k,label:k+'/USDT'};}));
    group('Emas & Indeks',[{key:'XAUUSD',label:'XAUUSD / Emas (GC=F)'},{key:'IHSG',label:'IHSG (^JKSE)'},{key:'SP500',label:'S&P 500'}]);
    group('Saham IDX ('+state.market.idx.length+')',state.market.idx.map(function(x){return {key:'IDX:'+x.symbol,label:x.symbol+(x.name?' — '+x.name.slice(0,34):'')};}));
    group('Saham AS / Global ('+state.market.us.length+')',state.market.us.map(function(x){return {key:'US:'+x.symbol,label:x.symbol};}));
  }
  function resolve(key){
    if(CRYPTO[key]) return {kind:'crypto',sym:CRYPTO[key],label:key+'/USDT',series:state.series[key]};
    if(state.series[key]) return {kind:'series',label:state.series[key].label,series:state.series[key]};
    if(key.indexOf('IDX:')===0){
      var s=key.slice(4);
      var obj=state.market.idx.filter(function(x){return x.symbol===s;})[0];
      if(obj) return {kind:'stock',label:s+' (IDX)',market:'IDX',obj:obj,series:state.series[s+'.JK']};
    }
    if(key.indexOf('US:')===0){
      var u=key.slice(3);
      var o=state.market.us.filter(function(x){return x.symbol===u;})[0];
      if(o) return {kind:'stock',label:u+' (AS)',market:'US',obj:o,series:state.series[u]};
    }
    return null;
  }
  function drawLine(points,color,label){
    var vals=points.map(function(p){return p.c;});
    var mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals);
    var pad=(mx-mn)||Math.max(mx*0.01,1); mn-=pad*0.15; mx+=pad*0.15;
    var W=760,H=240,L=62,R=18,T=18,B=34,iw=W-L-R,ih=H-T-B;
    function X(i){return L+i*iw/(points.length-1);}
    function Y(v){return T+ih-((v-mn)/(mx-mn))*ih;}
    while(svgHost.firstChild) svgHost.removeChild(svgHost.firstChild);
    var svg=svgEl('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Grafik '+label});
    for(var g=0;g<=4;g++){
      var gy=T+g*ih/4;
      svg.appendChild(svgEl('line',{x1:L,y1:gy,x2:W-R,y2:gy,stroke:'#e5e0d5','stroke-width':1}));
      var t=svgEl('text',{x:L-8,y:gy+4,'text-anchor':'end','font-size':11,fill:'#5f5b54'});
      t.textContent=fmt(mx-g*(mx-mn)/4); svg.appendChild(t);
    }
    var line='',area='M '+X(0)+' '+(T+ih);
    points.forEach(function(p,i){line+=(i?' L ':'M ')+X(i)+' '+Y(p.c);area+=' L '+X(i)+' '+Y(p.c);});
    area+=' L '+X(points.length-1)+' '+(T+ih)+' Z';
    svg.appendChild(svgEl('path',{d:area,fill:color,'fill-opacity':0.12}));
    svg.appendChild(svgEl('path',{d:line,fill:'none',stroke:color,'stroke-width':2.5,'stroke-linejoin':'round','stroke-linecap':'round'}));
    points.forEach(function(p,i){
      var c=svgEl('circle',{cx:X(i),cy:Y(p.c),r:3.5,fill:color,stroke:'#fff','stroke-width':1.5});
      var tt=svgEl('title',{});tt.textContent=p.d+': '+fmt(p.c);c.appendChild(tt);svg.appendChild(c);
      if(i===0||i===points.length-1||i===Math.floor(points.length/2)){
        var lt=svgEl('text',{x:X(i),y:H-10,'text-anchor':'middle','font-size':11,fill:'#5f5b54'});
        lt.textContent=String(p.d).slice(5);svg.appendChild(lt);
      }
    });
    svgHost.appendChild(svg);
    var ch=(points[points.length-1].c-points[0].c)/points[0].c*100;
    priceEl.textContent=label+' · '+fmt(points[points.length-1].c)+' ('+(ch>=0?'+':'')+fmt(ch)+'% · '+points[0].d+' → '+points[points.length-1].d+')';
    priceEl.style.color=ch>=0?'#15803d':'#b91c1c';
  }
  function drawBars(rows,label){
    while(svgHost.firstChild) svgHost.removeChild(svgHost.firstChild);
    var mx=Math.max.apply(null,rows.map(function(r){return Math.abs(r.v);}))||1;
    rows.forEach(function(r){
      var line=el('div','mkt-bar');
      line.appendChild(el('span','mkt-bar-label',r.k));
      var tr=el('div','mkt-bar-track'),fl=el('div','mkt-bar-fill');
      fl.style.width=(Math.abs(r.v)/mx*100)+'%';fl.style.background=r.c||'#b91c1c';
      tr.appendChild(fl);line.appendChild(tr);
      line.appendChild(el('span','mkt-bar-val',r.txt));svgHost.appendChild(line);
    });
    priceEl.textContent=label;
    priceEl.style.color='#111';
  }
  function render(){
    var item=resolve(state.selected); if(!item) return;
    if(item.series&&item.series.points&&item.series.points.length>=2){
      drawLine(item.series.points,item.series.color||'#b91c1c',item.label);
      statusEl.textContent=state.live?('Live Binance · '+new Date().toLocaleTimeString('id-ID')):('Data Yahoo Finance via situs · '+state.updated+' · auto-refresh 60 detik');
      noteEl.textContent='Grafik 7 hari penutupan. Saham/emas mengikuti pembaruan data situs, bukan tick real-time; crypto live dari Binance publik. Bukan saran investasi.';
    } else if(item.kind==='stock'&&item.obj){
      var o=item.obj,rows=[];
      rows.push({k:'Harga terakhir',v:o.price,txt:fmt(o.price),c:'#0f766e'});
      rows.push({k:'Perubahan harian',v:Math.abs(o.changePct||0),txt:(o.changePct>0?'+':'')+fmt(o.changePct)+'%',c:o.changePct>=0?'#16a34a':'#dc2626'});
      if(o.per||o.pe) rows.push({k:'PER / PE',v:o.per||o.pe,txt:fmt(o.per||o.pe),c:'#2563eb'});
      if(o.roe) rows.push({k:'ROE (%)',v:o.roe,txt:fmt(o.roe)+'%',c:'#7c3aed'});
      if(o.pbv||o.pb) rows.push({k:'PBV / PB',v:o.pbv||o.pb,txt:fmt(o.pbv||o.pb),c:'#d97706'});
      if(o.divYield) rows.push({k:'Dividend yield',v:o.divYield,txt:fmt(o.divYield)+'%',c:'#0891b2'});
      drawBars(rows,item.label+' · '+(o.name?o.name+' · ':'')+(o.sector?o.sector+' · ':'')+'data 30–31 Des 2026');
      statusEl.textContent='Grafik perbandingan data terverifikasi · histori 7 hari belum tersedia untuk emiten ini';
      noteEl.textContent='Emiten ini bagian dari '+state.market[item.market==='IDX'?'idx':'us'].length+' saham di papan; histori 7 hari tersedia untuk 27 aset pilihan dan 10 crypto live. Bukan saran investasi.';
    } else {
      drawBars([{k:'Data',v:1,txt:'belum tersedia'}],item.label);
      statusEl.textContent='Data belum tersedia';
    }
  }
  function refreshLive(){
    var item=resolve(state.selected);
    if(!item||item.kind!=='crypto'){state.live=false;render();return;}
    fetch('https://api.binance.com/api/v3/klines?symbol='+item.sym+'&interval=1d&limit=7',{cache:'no-store'})
      .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
      .then(function(rows){
        if(!Array.isArray(rows)||rows.length<2)return;
        state.series[item.key||state.selected]={color:'#b91c1c',points:rows.map(function(k){return {d:new Date(k[0]).toISOString().slice(0,10),c:Number(k[4])};})};
        state.live=true;render();
      }).catch(function(){state.live=false;render();});
  }
  function load(){
    Promise.all([
      fetch('/tech/finance-live.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}),
      fetch('/tech/finance-market.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;})
    ]).then(function(res){
      if(res[0]&&res[0].series){state.series=res[0].series;state.updated=res[0].updated;}
      if(res[1]){state.market.idx=res[1].idx||[];state.market.us=res[1].us||[];}
      buildSelect();refreshLive();
    }).catch(function(){statusEl.textContent='Gagal memuat data grafik.';});
  }
  var wrap=el('div','live-chart-box');
  var head=el('div','live-chart-head');
  head.appendChild(el('strong','','Grafik Pasar Terbaru · Semua Aset'));
  statusEl=el('span','muted','Memuat…'); head.appendChild(statusEl);
  var btn=el('button','','Perbarui');btn.type='button';btn.addEventListener('click',function(){load();refreshLive();});head.appendChild(btn);
  var selWrap=el('div','live-chart-select');
  selectEl=el('select');selectEl.setAttribute('aria-label','Pilih aset');
  selectEl.addEventListener('change',function(){state.selected=selectEl.value;state.live=false;render();refreshLive();});
  selWrap.appendChild(selectEl);
  priceEl=el('p','live-chart-price','');
  svgHost=el('div','live-chart-svg');
  noteEl=el('p','muted','');
  wrap.appendChild(head);wrap.appendChild(selWrap);wrap.appendChild(priceEl);wrap.appendChild(svgHost);wrap.appendChild(noteEl);
  while(root.firstChild)root.removeChild(root.firstChild);
  root.appendChild(wrap);
  load();
  setInterval(function(){load();},60000);
})();
