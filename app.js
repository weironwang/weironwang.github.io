"use strict";
// Static pages and language selection also work without JavaScript.
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const lang = $('#lang'), theme = $('#theme'), query = $('#find');
const filters = $$('.filters button'), papers = $$('.paper');
const tr = (en,zh) => lang.checked ? zh : en;
const read = k => { try { return localStorage.getItem('ww.'+k) } catch { return null } };
function save(k,v) { try { localStorage.setItem('ww.'+k,v) } catch {} }
let kind = 'all';
function highlightSection(){
  const pub = location.hash === '#publications';
  const rect = $('#projects').getBoundingClientRect();
  const point = $('header').getBoundingClientRect().bottom + 70;
  const project = !pub && rect.top <= point && rect.bottom > point;
  $('.shell').classList.toggle('at-projects',project);
  $('.pub-link').setAttribute('aria-current',pub?'page':'false');
  $('.about-link').setAttribute('aria-current',pub||project?'false':'page');
  $('.project-link').setAttribute('aria-current',project?'location':'false');
}
function showPage() {
  const pub = location.hash === '#publications';
  highlightSection();
  $('#back').href = pub?'#publications':'#about';
  document.documentElement.lang = tr('en','zh-CN');
  document.title = (pub?tr('Publications','学术论文'):tr('Surgical Robotics & Medical AI','手术机器人与医疗人工智能'))+' | '+tr('Weirong Wang · 王炜荣','王炜荣 · Weirong Wang');
  query.placeholder = tr('Search papers, authors…','搜索主题、作者、刊名…');
}
function selectPapers() {
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  filters.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.kind===kind)));
  papers.forEach(p => {
    const group = kind==='all'||(kind==='first'?p.dataset.first==='1':p.dataset.type===kind);
    const title = [p.querySelector('h3').textContent,p.querySelector('.authors').textContent,p.querySelector('.venue').textContent,p.querySelector('h3 a')?.href ?? '',p.querySelector('.links a')?.href ?? '',p.dataset.keywords,'王炜荣'].join(' ').toLowerCase();
    p.hidden = !group || !terms.every(q=>title.includes(q));
  });
  $$('.year').forEach(y=>y.hidden=!y.querySelector('.paper:not([hidden])'));
  const n = papers.filter(a=>!a.hidden).length;
  $('#empty').hidden = n>0;
  $('#export').disabled = n===0;
  $('#status').textContent = tr(n+' results',n+' 篇结果');
}
filters.forEach(el=>el.addEventListener('click',()=>{kind=el.dataset.kind;selectPapers()}));
query.addEventListener('input',selectPapers);
$('#reset').addEventListener('click',()=>{kind='all';query.value='';selectPapers();query.focus()});
$('#export').addEventListener('click',()=>{
  const text = $$('.paper:not([hidden]) code').map(c=>c.textContent).join('\n\n')+'\n';
  const a = document.createElement('a');
  a.download = 'Weirong-Wang.bib';
  a.href = URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),15000);
});
$$('.copy').forEach(b=>b.addEventListener('click',async()=>{
  const code = b.parentNode.querySelector('code');
  let success=false;
  try { await navigator.clipboard.writeText(code.textContent);success=true } catch {
    const sel = window.getSelection(), range=document.createRange();range.selectNodeContents(code);
    sel.removeAllRanges();sel.addRange(range);
    try {success = document.execCommand('copy')} catch {}
    if(success)sel.removeAllRanges();
  }
  const original = b.original ??= b.innerHTML;
  b.textContent=success?tr('Copied','已复制'):tr('Text selected · Ctrl/Cmd+C','已选中，请按 Ctrl/Cmd+C');
  $('#status').textContent=b.textContent;
  clearTimeout(b.timer);
  b.timer=setTimeout(()=>{b.innerHTML=original},2500);
}));
const requested = new URLSearchParams(location.search).get('lang');
lang.checked=(requested||read('lang'))==='zh';
theme.checked=read('theme')==='dark';
lang.addEventListener('change',()=>{
  const onProject = location.hash === '#projects' || $('.shell').classList.contains('at-projects');
  save('lang',tr('en','zh'));
  showPage();
  if(onProject)requestAnimationFrame(()=>{$('#projects').scrollIntoView();highlightSection()});
});
window.addEventListener('scroll',highlightSection,{passive:true});
window.addEventListener('resize',highlightSection);
theme.addEventListener('change',()=>save('theme',theme.checked?'dark':'light'));
window.addEventListener('hashchange',()=>{
  showPage();
  if(location.hash==='#projects') $('#projects').scrollIntoView();
  else window.scrollTo(0,0);
});
$('#back').addEventListener('click',e=>{
  if(location.hash==='#projects')return;
  e.preventDefault();
  window.scrollTo(0,0);
});
document.documentElement.classList.add('js');
showPage();
selectPapers();

// The large view reuses the same illustrations as the homepage.
const plates = $$('.plate'), viewer = $('#viewer');
let slide = 0;
function setSlide(n) {
  slide = (n + plates.length) % plates.length;
  const plate = plates[slide], img = plate.querySelector('img');
  const {en,zh,captionEn,captionZh} = img.dataset;
  $('#shown').src = img.src;
  $('#shown').alt = tr(en,zh);
  $('#fig-title').textContent = tr(en,zh);
  $('#fig-description').textContent = tr(captionEn,captionZh);
  $('#position').textContent = (slide+1)+' / '+plates.length;
  $('#fig-link').href = plate.closest('article').querySelector('h3 a').href;
}
plates.forEach((plate,i) => plate.addEventListener('click',()=>{
  setSlide(i);
  viewer.showModal();
}));
$('#previous').addEventListener('click',()=>setSlide(slide-1));
$('#next').addEventListener('click',()=>setSlide(slide+1));
$('#dismiss').addEventListener('click',()=>viewer.close());
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')setSlide(slide-1);
  if(e.key==='ArrowRight')setSlide(slide+1);
});
viewer.addEventListener('click',e=>{
  if(e.target!==viewer)return;
  const r=viewer.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();
});
