import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'

const base = '/eyeshine-site/'
const origin = 'https://bufferjjh.github.io' + base
const notes = base + 'field-notes/'
const out = 'dist/'
mkdirSync(out+'field-notes',{recursive:true})
const art = ['between-the-roots','across-the-river','at-the-waterline']
const files = ['mark.svg','favicon.svg','social.jpg','style.css','light.js',
  'eb-garamond-latin-400-normal.woff2','eb-garamond-latin-400-italic.woff2',
  'ibm-plex-sans-latin-400-normal.woff2','eb-garamond-LICENSE.txt','ibm-plex-sans-LICENSE.txt']
for(const name of art) for(const size of [960,1672]) for(const type of ['avif','webp'])
  files.push(name+'-'+size+'.'+type)
for(const file of files) copyFileSync(file,out+file)

function picture(i,alt,cls=''){
  const src = base+art[i]+'-'
  const set = type => src+'960.'+type+' 960w, '+src+'1672.'+type+' 1672w'
  return `<picture class="${cls}"><source type="image/avif" srcset="${set('avif')}">
  <img width="1672" height="941" src="${src}1672.webp" srcset="${set('webp')}" alt="${alt}"
  ${i?'loading="lazy"':'fetchpriority="high"'}></picture>`
}
const profile = '<a href="https://github.com/bufferjjh">Creator on GitHub</a>'
const back = `<a class="link" href="${base}#river">Return to the river</a>`
const logo = `<img src="${base}mark.svg" alt="EYESHINE" width="741" height="107">`
function page(path,title,description,body){
  const url = origin+path
  writeFileSync(out+(path==='404.html'?path:path+'index.html'),`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<link rel="canonical" href="${url}"><link rel="icon" href="${base}favicon.svg">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${url}"><meta property="og:type" content="${path==='field-notes/'?'article':'website'}">
<meta property="og:image" content="${origin}social.jpg"><meta property="og:image:alt" content="EYESHINE concept art. A jaguar wades out from beneath the trees.">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="${base}eb-garamond-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}style.css"></head><body>
<header><a href="${base}" aria-label="EYESHINE home">${path?logo:'<img src="'+base+'favicon.svg" width="34" height="34" alt=""> <span>In development <b>/</b> PC</span>'}</a>
<nav><a href="${base}#about">About</a><a href="${notes}">Field Notes</a></nav></header>
<main>${body}</main>
<footer><a href="${base}">${logo}</a><nav><a href="${base}#about">About</a><a href="${notes}">Field Notes</a>${profile}</nav></footer>
</body></html>`)
}

page('', 'EYESHINE — Psychological survival horror for PC',
  'Midnight in a tropical basin. Find a route to the rim and signal a rescue boat. An independent first-person survival horror game in development for PC.',`
<section class="hero">
  <div id="forest">
    ${picture(0,'Two pinpricks of reflected light among ferns and the buttresses of a rainforest tree.')}
    ${picture(0,'','beam')}${picture(0,'','eye left')}${picture(0,'','eye right')}
  </div>
  <div class="title">
    <div class="small">Psychological survival horror</div>
    <h1>${logo}</h1>
    <em>How long has it been there?</em>
  </div>
  <a class="enter small" href="#river">Follow the river</a>
</section>
<section id="river">
  ${picture(1,'A distant jaguar crosses the opposite bank above a dark reflection of the canopy.')}
  <div class="story">
    <h2>Everyone starts beneath the same tree. The story is how you get out.</h2>
    <p>EYESHINE is a single-player, first-person psychological survival horror game in development for PC.</p>
    <p>You begin at midnight beneath a giant tree in a tropical basin. Cross the forest, find a way to the rim and signal a rescue boat. Your compass gives you north. You choose the route.</p>
    <p>Then you see the trees reflected in the river. You switch off your flashlight to take a photograph. You wait for the last ripple to settle.</p>
    <p>For a full minute your back is to the trees.</p>
    <a class="link" href="${notes}">What happens if you never arrive?</a>
  </div>
</section>
<section class="water">
  ${picture(2,'A jaguar steps down into black water, its whiskers catching the light.')}
  <div class="replay"><h2 class="small">After death · Planned replay</h2>
  <p>Imagine watching your own flashlight move along the opposite bank. Rewind a few seconds. In the foreground, an ear turns.</p>
  <p>The animal was in the shot the whole time. You were looking straight at it.</p></div>
</section>
<div class="close"><p>Down here, your light gives you away.<br>At the rim, it’s how you get home.</p></div>
<section id="about"><h2>About</h2><div><p>I’m <a href="https://github.com/bufferjjh">bufferjjh</a>, the independent developer behind EYESHINE. I’m making it for people who would risk a long walk in the dark for a better look at an animal. The PC game is in early development. I’m testing how animals choose where to go and what they can sense along the way.</p>
<p class="credit">EYESHINE concept art · Between the Roots, Across the River and At the Waterline. These paintings show the intended lighting, not gameplay.</p></div></section>
<script type="module" src="${base}light.js"></script>`)

const chapters = readFileSync('essay.txt','utf8').trim().split(/\s*\n#/).map(section=>{
  const [heading,...paras] = section.replace(/^#/,'').split('\n').filter(Boolean)
  const [id,...words] = heading.split(' ')
  return {id,title:words.join(' '),paras}
})
page('field-notes/','A forest with nobody in it — EYESHINE Field Notes',
  'A riverbank experiment in EYESHINE. How a jaguar can hear a splash, remember it and keep walking.',`
<article><div class="small">Field Notes</div><h1>A forest with nobody in it</h1>
<nav aria-label="Contents">${chapters.map(c=>`<a href="#${c.id}">${c.title}</a>`).join('')}</nav>
${chapters.map((c,i)=>`<section id="${c.id}"><h2><a href="#${c.id}">${c.title}</a></h2>
${i===0?'<aside aria-hidden="true">There’s no player in either run.</aside>':''}
${c.paras.map(p=>'<p>'+p+'</p>').join('\n')}</section>`).join('\n')}
${back}</article>`)
page('404.html','Page not found — EYESHINE','Return to EYESHINE.',`<article><div class="small">404</div><h1>Page not found</h1>${back}</article>`)
