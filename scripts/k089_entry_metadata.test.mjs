// K-089: source-only verification. Does not fetch networks or publish a site.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const publicDir=join(dirname(fileURLToPath(import.meta.url)),'..','public');
const entries=[
  ['index.html','https://groups.hampemtarutaru.com/'],
  ['about.html','https://groups.hampemtarutaru.com/about.html'],
  ['privacy.html','https://groups.hampemtarutaru.com/privacy.html'],
  ['guide/zensho.html','https://groups.hampemtarutaru.com/guide/zensho.html'],
  ['guide/washington-hotel.html','https://groups.hampemtarutaru.com/guide/washington-hotel.html'],
  ['guide/dormy-inn.html','https://groups.hampemtarutaru.com/guide/dormy-inn.html'],
  ['guide/index.html','https://groups.hampemtarutaru.com/guide/']
];
const load=p=>readFileSync(join(publicDir,p),'utf8');

test('each current public HTML has one unique self-canonical URL',()=>{
  for(const [file,url] of entries){
    const html=load(file);
    const canonical=[...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)];
    assert.equal(canonical.length,1,file);
    assert.equal(canonical[0][1],url,file);
    assert.match(html,/<meta name="description" content="[^"]+">/);
    assert.doesNotMatch(html,/<meta name="robots"[^>]*noindex/i);
  }
});

test('sitemap enumerates existing public pages and no QA/prototype paths',()=>{
  const xml=load('sitemap.xml');
  const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
  assert.deepEqual(urls,entries.map(([,url])=>url));
  assert.match(xml,/^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.doesNotMatch(xml,/qa\/|seo-poc|noindex|\/groups\/zensho/i);
});

test('home text preview always agrees with canonical and source title',()=>{
  const home=load('index.html');
  const title=home.match(/<title>([^<]+)<\/title>/)[1];
  const description=home.match(/<meta name="description" content="([^"]+)">/)[1];
  assert.match(home,/<meta property="og:type" content="website">/);
  assert.match(home,/<meta property="og:locale" content="ja_JP">/);
  assert.ok(home.includes('<meta property="og:title" content="'+title+'">'));
  assert.ok(home.includes('<meta property="og:description" content="'+description+'">'));
  assert.ok(home.includes('<meta property="og:url" content="https://groups.hampemtarutaru.com/">'));
  // An actual published image asset is needed before adding og:image.
  assert.doesNotMatch(home,/<meta property="og:image"/);
});

test('pilot guide has a static homepage link and all five brand search links',()=>{
  assert.ok(load('index.html').includes('href="./guide/zensho.html"'));
  const guide=load('guide/zensho.html');
  const data=JSON.parse(load('data.json'));
  for(const name of ['すき家','なか卯','はま寿司','ココス','ジョリーパスタ']){
    const b=data.brands.find(b=>b.name===name&&b.group==='zensho');
    assert.ok(b,name);assert.ok(guide.includes(b.operator),name);
    assert.ok(guide.includes('href="../?q='+encodeURIComponent(name)+'"'),name);
  }
});

test('Washington guide is linked and preserves two separate hotel groups',()=>{
  const home=load('index.html'), guide=load('guide/washington-hotel.html');
  const data=JSON.parse(load('data.json'));
  assert.ok(home.includes('href="./guide/washington-hotel.html"'));
  for(const [name,id] of [['ワシントンホテル（藤田観光）','fujita-kanko-hotels'],['ワシントンホテルプラザ','washington-hotel-co']]){
    assert.ok(data.brands.some(b=>b.name===name&&b.group===id),name);
    assert.ok(guide.includes('href="../?q='+encodeURIComponent(name)+'"'),name);
    assert.ok(data.groups.find(g=>g.id===id).summary.includes('業務提携'));
  }
  assert.ok(guide.includes('href="../?q='+encodeURIComponent('ワシントンホテル')+'"'));
  assert.ok(guide.includes("<script async src=\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5961699209666766\"\n     crossorigin=\"anonymous\"></script>\n<!-- この店_解説記事_下部 -->\n<ins class=\"adsbygoogle\"\n     style=\"display:block\"\n     data-ad-client=\"ca-pub-5961699209666766\"\n     data-ad-slot=\"1578404922\"\n     data-ad-format=\"auto\"\n     data-full-width-responsive=\"true\"></ins>\n<script>\n     (adsbygoogle = window.adsbygoogle || []).push({});\n</script>"));
  assert.equal((guide.match(/<ins class="adsbygoogle"/g)||[]).length,1);
  assert.ok(guide.indexOf('class="display-ad"') > guide.indexOf('id="difference"'));
  assert.ok(guide.indexOf('class="display-ad"') < guide.indexOf('id="sources"'));
  for(const path of ['about.html','privacy.html','guide/dormy-inn.html','guide/index.html']) assert.doesNotMatch(load(path),/adsbygoogle/);
  assert.ok(load('privacy.html').includes('Google AdSense'));
  assert.ok(load('privacy.html').includes('myadcenter.google.com'));
  assert.ok(guide.includes("<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIGB5+6AU9CI+14CS+64JTE\" rel=\"nofollow\">じゃらんnet</a>\n<img border=\"0\" width=\"1\" height=\"1\" src=\"https://www17.a8.net/0.gif?a8mat=4BIGB5+6AU9CI+14CS+64JTE\" alt=\"\">"));
  assert.ok(guide.indexOf('class="ad-disclosure"') < guide.indexOf('<h1>'));
  assert.ok(guide.indexOf('class="booking-ad"') > guide.indexOf('id="sources"'));
  assert.equal((guide.match(/https:\/\/px\.a8\.net\//g)||[]).length,1);
  for(const path of ['index.html','guide/zensho.html','about.html']) assert.doesNotMatch(load(path),/px\.a8\.net|www17\.a8\.net/);
  assert.ok(load('privacy.html').includes('株式会社ファンコミュニケーションズ'));
  assert.ok(load('privacy.html').includes('広告配信に関するデータ集計'));
});

test('About discloses advertising and editorial independence',()=>{
  const about=load('about.html');
  assert.match(about,/Google AdSense/);
  assert.match(about,/A8\.net/);
  assert.match(about,/検索結果の表示順、解説記事の編集判断を変えることはありません/);
  assert.match(about,/広告と編集内容は区別します/);
});

test('additional display ads use distinct issued slots, only in approved locations',()=>{
  const home=load('index.html'), zensho=load('guide/zensho.html'), app=load('app-v2.js');
  assert.equal((home.match(/<ins class="adsbygoogle"/g)||[]).length,1);
  assert.equal((zensho.match(/<ins class="adsbygoogle"/g)||[]).length,1);
  assert.match(home,/<aside id="home-ad"[^>]*hidden>/);
  assert.ok(home.indexOf('id="home-ad"')>home.indexOf('id="updated"'));
  assert.ok(home.indexOf('id="home-ad"')<home.indexOf('<footer'));
  assert.match(home,/<template id="home-ad-template">[\s\S]*data-ad-slot="5649455373"[\s\S]*<\/template>/);
  assert.match(zensho,/data-ad-slot="1200120656"/);
  assert.ok(zensho.indexOf('class="display-ad"')>zensho.indexOf('id="difference"'));
  assert.ok(zensho.indexOf('class="display-ad"')<zensho.indexOf('id="sources"'));
  assert.match(app,/homeAdRequested/);
  assert.match(load('privacy.html'),/トップページおよび一部の解説記事ではGoogle AdSense/);
});
