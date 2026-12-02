(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, value) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (value !== undefined) n.textContent = value;
    return n;
  };
  const normalize = (v) => String(v || '').normalize('NFKC').toLowerCase()
    .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[・\s\-_ー]/g, '');
  let db = null, view = 'home', selectedGroup = '', activeFilter = 'すべて';
  let groupsById = new Map(), brandsByGroup = new Map(), searchIndex = [], categories = new Set();
  let pageItems=[], shown=0, pageSize=20, pageTarget=null, makeCard=null;
  const features=new Map([
    ['kyoritsu-hotels',['./guide/dormy-inn.html','看板の向こう側：ドーミーインの誕生 →']],
    ['fujita-kanko-hotels',['./guide/washington-hotel.html','ワシントンホテルの系列を解説 →']],
    ['washington-hotel-co',['./guide/washington-hotel.html','ワシントンホテルの系列を解説 →']],
    ['zensho',['./guide/zensho.html','ゼンショーグループガイド →']]
  ]);
  const groupById=id=>groupsById.get(id);
  const categoryMatches=b=>activeFilter==='すべて'||b.category===activeFilter||(activeFilter==='飲食'&&b.category==='居酒屋');
  const validCategory=c=>c==='すべて'||categories.has(c);
  const format=n=>n.toLocaleString('ja-JP');
  function internal(href,label,cls='source'){const a=el('a',cls,label);a.href=href;return a;}
  const groupURL=id=>'./?group='+encodeURIComponent(id)+'#directory';
  function buildIndex(){
    groupsById=new Map(db.groups.map(g=>[g.id,g]));
    brandsByGroup=new Map(db.groups.map(g=>[g.id,[]]));
    categories=new Set();
    for(const b of db.brands){if(!groupsById.has(b.group))continue;brandsByGroup.get(b.group).push(b);categories.add(b.category);}
    searchIndex=db.brands.filter(b=>groupsById.has(b.group)).map(b=>({brand:b,exact:[b.name,...(b.aliases||[])].map(normalize),groupKeys:[groupById(b.group).name,groupById(b.group).company].map(normalize)}));
  }
  function readLocation(){
    const p=new URLSearchParams(location.search);
    $('search').value=p.get('q')||'';
    selectedGroup=p.get('group')||'';
    activeFilter=validCategory(p.get('category'))?p.get('category'):'すべて';
    view=normalize($('search').value)?'search':selectedGroup?'group':p.get('view')==='groups'||activeFilter!=='すべて'?'groups':'home';
  }
  function writeLocation(push=false){
    if(location.protocol!=='http:'&&location.protocol!=='https:')return;
    const u=new URL(location.href);
    ['q','view','group','category'].forEach(k=>u.searchParams.delete(k));
    if(view==='search')u.searchParams.set('q',$('search').value.trim());
    if(view==='groups')u.searchParams.set('view','groups');
    if(view==='group')u.searchParams.set('group',selectedGroup);
    if((view==='groups'||view==='search')&&activeFilter!=='すべて')u.searchParams.set('category',activeFilter);
    if(view==='home')u.hash='';
    const next=u.pathname+u.search+u.hash;
    if(next===location.pathname+location.search+location.hash)return;
    if(push)history.pushState(null,'',next);else history.replaceState(null,'',next);
  }
  function chooseBrand(name){
    $('search').value=name;view='search';selectedGroup='';activeFilter='すべて';writeLocation(true);render();
    $('search').focus();$('directory').scrollIntoView({block:'start'});
  }
  function link(href, label) {
    const a = el('a','source',label);
    a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  }
  function sectionDetailFor(group, items) {
    const card = el('article','group-card');
    const heading = el('div','group-heading');
    const dot = el('span','group-dot');dot.style.background = group.accent;
    const top = el('div'); top.append(el('h3','',group.name),el('p','group-company',group.company));
    heading.append(dot,top);card.append(heading,el('p','group-summary',group.summary));
    const pillWrap = el('div','brand-list');
    items.forEach(item => {
      const button = el('button','brand-pill',item.name);button.type='button';
      button.addEventListener('click',()=>{chooseBrand(item.name);});
      pillWrap.append(button);
    });card.append(pillWrap);
    // Optional in-depth operator view, limited to audited pilot groups.
    if(group.id==='skylark'||group.id==='usmh'){
      const browse=el('a','group-hierarchy-link','運営会社別に見る →');
      browse.href='./groups/'+group.id+'.html';
      card.append(browse);
    }
    if((group.events||[]).length){const details=el('details','history'),summary=el('summary','', '成り立ちを少し見る'),list=el('ul');group.events.forEach(e=>list.append(el('li','',`${e.year}年 — ${e.text}`)));details.append(summary,list);card.append(details);}
    const feature=features.get(group.id);if(feature)card.append(internal(feature[0],feature[1],'group-hierarchy-link'));const bottom=el('div','group-bottom');bottom.append(link(group.source,'公式情報を確認 ↗'),el('span','group-date',`確認 ${group.checked}`));card.append(bottom);
    return card;
  }
  function resultFor(item){
    const g=groupById(item.group),card=el('article','result-card');
    card.style.borderTop=`4px solid ${g.accent}`;
    card.append(el('div','result-label',`${item.category} / 所属するグループ`),el('h3','',item.name),el('div','result-group',g.name));
    card.append(el('p','result-operator',`運営：${item.operator || '公式情報をご確認ください'}`));
    const row=el('div','detail-row');row.append(el('span','mini-tag','同じグループ'));const siblings=(brandsByGroup.get(item.group)||[]).filter(b=>b.name!==item.name).slice(0,5);
    siblings.forEach(b=>{const button=el('button','brand-pill',b.name);button.type='button';button.addEventListener('click',()=>{chooseBrand(b.name);});row.append(button);});card.append(row);
    const actions=el('div','result-actions');actions.append(internal(groupURL(g.id),'グループの詳細を見る →','group-hierarchy-link'),link(item.source,'出典を見る ↗'));
    const share=el('button','share','リンクをコピー');share.type='button';share.addEventListener('click',async()=>{
      const u=new URL('./?q='+encodeURIComponent(item.name),location.href);
      try{await navigator.clipboard.writeText(u.href);share.textContent='コピーしました';setTimeout(()=>share.textContent='リンクをコピー',1800);}catch{share.textContent='コピーに失敗しました';}
    });actions.append(share);card.append(actions);return card;
  }

  function compactGroup(g){
    const items=brandsByGroup.get(g.id).filter(categoryMatches),a=internal(groupURL(g.id),'','directory-group');
    const dot=el('span','group-dot');dot.style.background=g.accent;
    const info=el('div','directory-group-name');info.append(el('strong','',g.name),el('span','directory-company',g.company));
    a.append(dot,info,el('span','directory-count',format(items.length)+'件'),el('span','directory-arrow','›'));
    return a;
  }
  function updateMore(){
    const remaining=pageItems.length-shown;
    $('show-more').hidden=remaining<=0;
    $('show-more').textContent='さらに'+Math.min(remaining,pageSize)+'件表示（残り'+format(Math.max(remaining,0))+'件）';
    $('displayed-count').textContent=pageItems.length?format(pageItems.length)+'件中 '+format(shown)+'件表示':'';
  }
  function appendPage(){
    if(!pageTarget||!makeCard)return;
    const fragment=document.createDocumentFragment(),end=Math.min(shown+pageSize,pageItems.length);
    for(let i=shown;i<end;i++)fragment.append(makeCard(pageItems[i]));
    pageTarget.append(fragment);shown=end;updateMore();
  }
  function startPage(items,target,factory,size){
    pageItems=items;shown=0;pageTarget=target;makeCard=factory;pageSize=size;appendPage();
  }
  // Only the editorial home view may request this unit, once per document.
  // On leaving home remove the ad rather than repeatedly refreshing the slot.
  let homeAdRequested=false;
  function syncHomeAd(){
    const host=$('home-ad'), template=$('home-ad-template');
    if(!host||!template)return;
    if(view!=='home'){
      host.hidden=true;
      host.replaceChildren();
      return;
    }
    if(homeAdRequested)return;
    homeAdRequested=true;
    host.hidden=false;
    const fragment=template.content.cloneNode(true);
    const scripts=[...fragment.querySelectorAll('script')];
    scripts.forEach(s=>s.remove());
    host.append(fragment);
    for(const original of scripts){
      const script=document.createElement('script');
      for(const attr of original.attributes)script.setAttribute(attr.name,attr.value);
      script.textContent=original.textContent;
      host.append(script);
    }
  }
  function render(){
    if(!db)return;
    const q=normalize($('search').value.trim());
    $('clear').hidden=!$('search').value;
    $('home-reading').hidden=view!=='home';
    syncHomeAd();
    $('browse-all').hidden=view==='groups'&&activeFilter==='すべて';
    $('filters').hidden=view==='group';
    document.querySelectorAll('[data-filter]').forEach(b=>{const selected=b.dataset.filter===activeFilter;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
    const area=$('results'),groups=$('groups');
    area.replaceChildren();groups.replaceChildren();area.classList.toggle('show',view==='search');
    groups.classList.toggle('directory-list',view==='groups');groups.classList.toggle('single-group',view==='group');
    $('home-prompt').hidden=view!=='home';
    $('view-back').hidden=view==='home';
    $('count').textContent='';$('displayed-count').textContent='';$('show-more').hidden=true;
    pageItems=[];pageTarget=null;makeCard=null;shown=0;
    if(view==='search'){
      $('section-heading').textContent='検索結果';
      const matched=searchIndex.filter(x=>categoryMatches(x.brand)&&x.exact.concat(x.groupKeys).some(v=>v.includes(q)));
      const exact=matched.filter(x=>x.exact.includes(q)),exactSet=new Set(exact);
      const ordered=exact.concat(matched.filter(x=>!exactSet.has(x))).map(x=>x.brand);
      $('count').textContent=format(ordered.length)+'件';
      if(!ordered.length){area.append(el('div','empty','一致するお店が見つかりません。業種を「すべて」に戻すか、別名で検索してください。'));return;}
      const grid=el('div','results-grid');area.append(grid);startPage(ordered,grid,resultFor,20);
    }else if(view==='groups'){
      $('section-heading').textContent=activeFilter==='すべて'?'企業グループ一覧':activeFilter+'の企業グループ';
      const items=db.groups.filter(g=>(brandsByGroup.get(g.id)||[]).some(categoryMatches));
      const total=items.reduce((n,g)=>n+brandsByGroup.get(g.id).filter(categoryMatches).length,0);
      $('count').textContent=format(items.length)+'グループ・'+format(total)+'登録件';
      startPage(items,groups,compactGroup,30);
    }else if(view==='group'){
      $('section-heading').textContent='企業グループ詳細';
      const g=groupById(selectedGroup);
      if(!g){groups.append(el('div','empty','グループが見つかりません。企業一覧からお探しください。'));return;}
      const items=brandsByGroup.get(g.id)||[];
      $('count').textContent=format(items.length)+'登録件';groups.append(sectionDetailFor(g,items));
    }else{
      $('section-heading').textContent='業種から探す';
    }
  }
  function filterTo(category){
    if(!db||!validCategory(category))return;
    activeFilter=category;
    if(view!=='search'){view='groups';selectedGroup='';}
    writeLocation(true);render();
  }
  $('show-more').addEventListener('click',appendPage);
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>filterTo(b.dataset.filter)));
  let composing=false;
  function handleInput(){
    if(composing||!db)return;
    const next=normalize($('search').value)?'search':activeFilter==='すべて'?'home':'groups';
    const push=view!==next&&view!=='search';
    view=next;selectedGroup='';writeLocation(push);render();
  }
  $('search').addEventListener('compositionstart',()=>{composing=true;});
  $('search').addEventListener('compositionend',()=>{composing=false;handleInput();});
  $('search').addEventListener('input',handleInput);
  $('clear').addEventListener('click',()=>{$('search').value='';handleInput();$('search').focus();});
  window.addEventListener('popstate',()=>{if(db){readLocation();render();}});
  const backToTop=$('back-to-top');
  if(backToTop){
    const refresh=()=>{backToTop.hidden=window.scrollY<450;};
    window.addEventListener('scroll',refresh,{passive:true});
    backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
    refresh();
  }
  fetch('./data.json').then(r=>{if(!r.ok)throw Error('Failed to fetch data');return r.json();}).then(data=>{
    db=data;buildIndex();
    $('catalog-count').textContent=format(db.groups.length)+'グループ・'+format(db.brands.length)+'登録件';
    $('updated').textContent='データ更新日：'+data.updated+'　／　'+data.notice;
    const initial=$('search').value;readLocation();
    if(initial&&!$('search').value){$('search').value=initial;view='search';writeLocation(false);}
    render();
    if(location.hash==='#directory'&&view!=='home')$('directory').scrollIntoView({block:'start'});
  }).catch(err=>{$('results').classList.add('show');$('results').append(el('div','empty','データを読み込めませんでした。ページを再読み込みしてください。'));$('catalog-count').textContent='データ読み込みエラー';console.error(err);});
})();
