// K-089 browser smoke checks for the formal-service draft.
// Run against a LOCAL server. No external services, Cloudflare keys, or user data.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const base='http://127.0.0.1:8765';
const errors=[];
const browser=await chromium.launch({headless:true});
const run=async()=>{
  mkdirSync('qa-results',{recursive:true});
  const ctx=await browser.newContext({viewport:{width:1280,height:900}});
  // Prevent any external request, including affiliate impression pixels, during QA.
  await ctx.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  await ctx.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.__k089Copied=text;}}});
  });
  const page=await ctx.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  const rsp=await page.goto(base+'/',{waitUntil:'networkidle'});
  assert.equal(rsp?.status(),200);
  assert.match(await page.title(),/この店、どこの系列？/);
  assert.doesNotMatch(await page.title(),/試作/);
  assert.equal(await page.locator('.prototype').textContent(),'非公式サイト');
  await page.waitForFunction(()=>document.querySelector('#catalog-count')?.textContent.includes('グループ'));
  assert.match(await page.locator('#catalog-count').textContent(),/グループ.*登録件/);
  assert.equal(await page.locator('.directory-group').count(),0,'home must not render the full directory');
  assert.equal(await page.locator('#home-ad ins.adsbygoogle').getAttribute('data-ad-slot'),'5649455373');
  assert.ok(await page.locator('#home-ad').isVisible());
  await page.locator('#browse-all').click();
  await page.waitForFunction(()=>document.querySelectorAll('.directory-group').length>=3);
  assert.match(await page.locator('#count').textContent(),/グループ.*登録件/);
  assert.ok(await page.locator('#home-ad').isHidden());
  assert.equal(await page.locator('#home-ad ins.adsbygoogle').count(),0);
  await page.goto(base+'/',{waitUntil:'networkidle'});
  assert.equal(await page.locator('.result-card').count(),0);
  // K-093 mascot must be the real checked-in WebP and must not cover controls.
  const mascot=page.locator('.site-mascot-k093 img');
  assert.equal(await mascot.count(),1);
  assert.equal(await mascot.getAttribute('alt'),'パグミミーナ');
  assert.ok(await mascot.evaluate(img=>img.complete && img.naturalWidth>0),'mascot image did not load');
  const searchRect=await page.locator('#search').boundingBox();
  const mascotRect=await mascot.boundingBox();
  assert.ok(mascotRect.y>=searchRect.y+searchRect.height,'mascot covers desktop search');
  for(const slug of ['skylark','usmh']){
    const gp=await ctx.newPage();
    const gr=await gp.goto(base+'/groups/'+slug+'.html',{waitUntil:'networkidle'});
    assert.equal(gr?.status(),200,slug);
    assert.equal(await gp.locator('meta[name="robots"]').getAttribute('content'),'noindex,follow');
    const pimg=gp.locator('.mascot-k093-note img');
    assert.equal(await pimg.count(),1);
    assert.ok(await pimg.evaluate(img=>img.complete && img.naturalWidth>0),slug+' mascot missing');
    assert.ok((await gp.locator('.operator').count())>0,slug+' cards missing');
    await gp.close();
  }
  await page.screenshot({path:'qa-results/home-desktop.png',fullPage:false});
  for(const width of [320,390,1280]){
    const gp=await ctx.newPage();
    await gp.setViewportSize({width,height:850});
    await gp.goto(base+'/',{waitUntil:'networkidle'});
    await gp.locator('a[href="./guide/zensho.html"]').click();
    assert.match(await gp.title(),/ゼンショー/);
    assert.equal(await gp.locator('main .result-card').count(),5);
    assert.equal(await gp.locator('.display-ad ins.adsbygoogle').getAttribute('data-ad-slot'),'1200120656');
    assert.equal(await gp.locator('.display-ad .fineprint').textContent(),'広告');
    assert.ok(await gp.locator('.ad-disclosure').isVisible());
    assert.ok(await gp.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'guide overflow at '+width);
    await gp.screenshot({path:'qa-results/guide-zensho-'+width+'.png',fullPage:true});
    await gp.locator('a[href="../?q='+encodeURIComponent('なか卯')+'"]').click();
    await gp.waitForFunction(()=>document.querySelector('#results .result-card')?.textContent.includes('ゼンショー'));
    await gp.close();
  }


  // The second editorial guide: verify the actual page, image, responsive layout and search navigation.
  for(const width of [320,390,1280]){
    const gp=await ctx.newPage();
    gp.on('pageerror',e=>errors.push(e.message));
    await gp.setViewportSize({width,height:850});
    await gp.goto(base+'/',{waitUntil:'networkidle'});
    await gp.locator('a[href="./guide/washington-hotel.html"]').click();
    assert.match(await gp.title(),/ワシントンホテル/);
    assert.equal(await gp.locator('main .result-card').count(),2);
    assert.equal(await gp.locator('#sources + ul a, section[aria-labelledby="sources"] ul a').count(),8);
    assert.ok(await gp.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'Washington guide overflow at '+width);
    assert.ok(await gp.locator('.ad-disclosure').isVisible());
    const disclosure=await gp.locator('.ad-disclosure').boundingBox();
    assert.ok(disclosure.y>=0&&disclosure.y+disclosure.height<=850,'ad disclosure outside initial viewport');
    const display=gp.locator('.display-ad');
    assert.equal(await display.count(),1);
    assert.equal(await display.locator('ins.adsbygoogle').getAttribute('data-ad-slot'),'1578404922');
    assert.equal(await display.locator('ins.adsbygoogle').getAttribute('data-full-width-responsive'),'true');
    assert.equal(await display.locator('.fineprint').textContent(),'広告');
    const adLink=gp.locator('.booking-ad a');
    assert.equal(await adLink.count(),1);
    assert.equal(await adLink.textContent(),'じゃらんnet');
    assert.equal(await adLink.getAttribute('rel'),'nofollow');
    assert.equal(await gp.locator('.booking-ad img').count(),1);
    const img=gp.locator('main img[src="../assets/pugmimina-dig.webp"]');
    await img.scrollIntoViewIfNeeded();
    await gp.waitForFunction(()=>{const img=document.querySelector('main img[src="../assets/pugmimina-dig.webp"]');return img?.complete&&img.naturalWidth>0;});
    await gp.screenshot({path:'qa-results/guide-washington-'+width+'.png',fullPage:true});
    for(const [query,expected,excluded] of [
      ['ワシントンホテル（藤田観光）','藤田観光','ワシントンホテル株式会社（ワシントンホテルプラザ'],
      ['ワシントンホテルプラザ','ワシントンホテル株式会社','藤田観光（ホテル椿山荘東京']
    ]){
      await gp.locator('a[href="../?q='+encodeURIComponent(query)+'"]').click();
      await gp.waitForFunction(()=>document.querySelector('#results .result-card'));
      const cards=await gp.locator('#results').innerText();
      assert.ok(cards.includes(expected),query);
      assert.ok(!cards.includes(excluded),query);
      await gp.goBack({waitUntil:'networkidle'});
    }
    await gp.locator('a[href="../?q='+encodeURIComponent('ワシントンホテル')+'"]').click();
    await gp.waitForFunction(()=>document.querySelector('#results .result-card'));
    const cards=await gp.locator('#results').innerText();
    assert.ok(cards.includes('藤田観光')&&cards.includes('ワシントンホテル株式会社'));
    await gp.close();
  }

  await page.locator('#search').fill('なか卯');
  await page.waitForFunction(()=>new URL(location.href).searchParams.get('q')==='なか卯');
  assert.ok(await page.locator('#home-ad').isHidden());
  assert.equal(await page.locator('#home-ad ins.adsbygoogle').count(),0);
  assert.ok(await page.locator('.result-card').count()>0);
  assert.match(await page.locator('.result-card').first().innerText(),/ゼンショー/);
  assert.match(await page.locator('.result-card').first().innerText(),/なか卯/);
  await page.locator('.result-card .share').first().click();
  await page.waitForFunction(()=>Boolean(window.__k089Copied));
  assert.equal(new URL(await page.evaluate(()=>window.__k089Copied)).searchParams.get('q'),'なか卯');
  await page.screenshot({path:'qa-results/search-desktop.png',fullPage:false});

  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.locator('#search').inputValue(),'なか卯');
  assert.ok(await page.locator('.result-card').count()>0,'shared query is not restored');
  await page.locator('#clear').click();
  assert.equal(await page.locator('#search').inputValue(),'');
  assert.equal(new URL(page.url()).searchParams.has('q'),false);
  await page.locator('[data-filter="スーパー"]').click();
  assert.equal(await page.locator('[data-filter="スーパー"]').getAttribute('aria-pressed'),'true');
  assert.ok(await page.locator('.directory-group').count()>0,'supermarket category rendered no groups');
  await page.locator('[data-filter="すべて"]').click();

  assert.equal(await page.locator('.footer-links a[href="https://ws.formzu.net/fgen/S91789198/"]').count(),1,'home footer contact link missing');
  await page.locator('.footer-links a[href="./about.html"]').click();
  assert.match(await page.title(),/このサイトについて/);
  assert.equal((await page.locator('h1').count()),1);
  assert.match(await page.locator('main').innerText(),/運営|出典/);
  assert.match(await page.locator('main').innerText(),/登記された法人ではありません/);
  const aboutContact=page.locator('.info-section a[href="https://ws.formzu.net/fgen/S91789198/"]');
  assert.equal(await aboutContact.count(),1,'shared contact link missing from About');
  assert.equal(await aboutContact.getAttribute('rel'),'noopener noreferrer');
  assert.doesNotMatch(await page.locator('main').innerText(),/公開前草案/);
  assert.equal((await page.locator('a[href="./"]').count())>0,true);
  await page.locator('a[href="./privacy.html"]').first().click();
  assert.match(await page.title(),/プライバシー/);
  assert.match(await page.locator('main').innerText(),/Web Analyticsを使用しています/);
  const privacyContact=page.locator('.info-section a[href="https://ws.formzu.net/fgen/S91789198/"]');
  assert.equal(await privacyContact.count(),1,'shared contact link missing from Privacy');
  assert.match(await page.locator('main').innerText(),/Formzu/);
  assert.doesNotMatch(await page.locator('main').innerText(),/公開前草案/);
  assert.match(await page.locator('main').innerText(),/\?q=/);

  const mobCtx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  await mobCtx.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  const mob=await mobCtx.newPage();
  mob.on('pageerror',e=>errors.push(e.message));
  await mob.goto(base+'/',{waitUntil:'networkidle'});
  await mob.waitForFunction(()=>document.querySelector('#catalog-count')?.textContent.includes('グループ'));
  assert.equal(await mob.locator('.directory-group').count(),0);
  await mob.locator('#browse-all').click();
  await mob.waitForFunction(()=>document.querySelectorAll('.directory-group').length>0);
  await mob.goto(base+'/',{waitUntil:'networkidle'});
  const dims=await mob.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  assert.ok(dims.scroll<=dims.client+1,'Mobile page overflows viewport: '+JSON.stringify(dims));
  const mobileMascot=mob.locator('.site-mascot-k093 img');
  assert.equal(await mobileMascot.count(),1);
  assert.ok(await mobileMascot.evaluate(img=>img.complete && img.naturalWidth>0));
  const mobileSearch=await mob.locator('#search').boundingBox();
  const mobileMascotRect=await mobileMascot.boundingBox();
  assert.ok(mobileMascotRect.y>=mobileSearch.y+mobileSearch.height,'mascot covers mobile search');
  const tinyCtx=await browser.newContext({viewport:{width:320,height:700},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  await tinyCtx.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  const tiny=await tinyCtx.newPage();
  await tiny.goto(base+'/',{waitUntil:'networkidle'});
  assert.ok(await tiny.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'K-093 320px horizontal overflow');
  assert.ok(await tiny.locator('.site-mascot-k093 img').evaluate(img=>img.complete && img.naturalWidth>0));
  await tinyCtx.close();
  await mob.screenshot({path:'qa-results/home-mobile.png',fullPage:false});
  await mob.locator('#search').fill('ガスト');
  assert.ok(await mob.locator('.result-card').count()>0);
  assert.ok(await mob.locator('#home-ad').isHidden());
  assert.match(await mob.locator('.result-card').first().innerText(),/ガスト/);
  await mob.screenshot({path:'qa-results/search-mobile.png',fullPage:false});
  await mob.goto(base+'/about.html',{waitUntil:'networkidle'});
  const aboutDim=await mob.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  assert.ok(aboutDim.scroll<=aboutDim.client+1,'Mobile About page overflows viewport');
  await mob.goto(base+'/privacy.html',{waitUntil:'networkidle'});
  const privacyDim=await mob.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
  assert.ok(privacyDim.scroll<=privacyDim.client+1,'Mobile Privacy page overflows viewport');
  assert.deepEqual(errors,[],'Uncaught client-side errors found');
  await mobCtx.close();
  await ctx.close();
  console.log('K-089 Chromium smoke: home, search, share URL, filters, info pages, mobile, no uncaught errors: PASS');
};
try{await run();}finally{await browser.close();}
