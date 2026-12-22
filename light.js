const scene = document.querySelector('#forest')
const eyes = [...scene.querySelectorAll('.eye')]
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let x = .5, y = .5, frame
function draw(){
  if(motion.matches) return
  const {width:w,height:h} = scene.getBoundingClientRect()
  const scale = Math.max(w/1672,h/941)
  const radius = Math.min(w,h)*.32
  const set = (el,key,v) => el.style.setProperty('--'+key,v+'px')
  set(scene,'radius',radius)
  set(scene,'x',w*x)
  set(scene,'y',h*y)
  eyes.forEach((eye,i)=>{
    const cx = (w-1672*scale)*.6672+(1102+27*i)*scale
    const cy = (h-941*scale)*.5+474*scale
    set(eye,'cx',cx)
    set(eye,'cy',cy)
    set(eye,'spot',10*scale)
    const distance = Math.hypot(w*x-cx,h*y-cy)
    eye.style.opacity = Math.max(0,Math.min(1,(radius*(1-.07*i)-distance)/(.22*radius)))
  })
  scene.classList.add('lit')
}
function reset(){
  cancelAnimationFrame(frame)
  scene.classList.remove('lit')
}
function aim(e){
  const rect = scene.getBoundingClientRect()
  x = (e.clientX-rect.left)/rect.width
  y = (e.clientY-rect.top)/rect.height
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(draw)
}
function configure(){
  reset()
  scene.tabIndex = motion.matches ? -1 : 0
}
configure()
motion.addEventListener('change',configure)
scene.setAttribute('role','group')
scene.setAttribute('aria-label','Forest. Use arrow keys to aim the flashlight. Escape turns it off.')
scene.addEventListener('pointermove',e=>{if(e.pointerType==='mouse') aim(e)})
scene.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse') reset()})
scene.addEventListener('click',aim)
scene.addEventListener('blur',reset)
scene.addEventListener('keydown',e=>{
  if(e.key==='Escape') return reset()
  if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key)) return
  e.preventDefault()
  const clamp = v=>Math.min(1,Math.max(0,v))
  x=clamp(x+.05*((e.key==='ArrowRight')-(e.key==='ArrowLeft')))
  y=clamp(y+.05*((e.key==='ArrowDown')-(e.key==='ArrowUp')))
  draw()
})
new ResizeObserver(()=>{if(scene.classList.contains('lit')) draw()}).observe(scene)
