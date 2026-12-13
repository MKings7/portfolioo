import {lazy,Suspense,useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Sun,Moon,Menu,X,ArrowUpRight,Download,ArrowDown,Search,Sparkles} from 'lucide-react'
import {projects,asset,home,route,person} from './model'
import {Tools,Contact,type Mode} from './Tools'
import {About,Impact,Resume} from './Profile'
import {Work,Case} from './Showcase'
import './studio.css'
const Wave=lazy(()=>import('./Wave'))
const nav=[['Work','work'],['Expertise','expertise'],['About','about'],['Services','services'],['CV','resume']]
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Nairobi',hour:'2-digit',minute:'2-digit'})
function Time(){
 const [now,set]=useState(new Date())
 useEffect(()=>{const t=setInterval(()=>set(new Date()),15000);return()=>clearInterval(t)},[])
 return <time>Nairobi, KE &nbsp; {clock.format(now)} EAT</time>
}
function Hero({open}:{open:(m:Mode)=>void}){
 return <section className="hero" id="home" onPointerMove={e=>{
  if(e.pointerType==='mouse'){e.currentTarget.style.setProperty('--x',(e.clientX/innerWidth-.5)*12+'px');e.currentTarget.style.setProperty('--y',(e.clientY/innerHeight-.5)*8+'px')}
 }}>
 <div className="visual">
 <div className="halo"/>
 <svg viewBox="0 0 450 527" className="portrait" role="img" aria-label="Martin Kimiti Munyua in his graduation gown">
 <defs><clipPath id="silhouette"><path d="M0 527L3 487Q8 451 22 430L16 422Q39 370 60 348L113 296L133 309L148 308L181 297L194 280L190 269L184 285L172 293L169 245L174 190L181 155L119 131L262 60L374 130L307 158L308 201L313 202L311 219L315 226L308 238L303 266L292 286L305 295L363 314L375 311Q410 344 442 437L437 441L449 527Z"/></clipPath></defs>
 <image href={asset('martin.webp')} width="450" height="527" clipPath="url(#silhouette)"/></svg>
 <Suspense fallback={null}><Wave/></Suspense>
 </div>
 <div className="wrap stage"><div className="copy">
 <div className="micro status"><i/>Available for projects <Time/></div>
 <h1>Martin<br/>Munyua<span>.</span></h1>
 <h2>Head of IT <span>&</span> Full-Stack Developer</h2>
 <p>{person.summary}</p>
 <div className="row"><a className="btn magnetic" href={home('work')} onPointerMove={e=>{
  if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const r=e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.transform='translate('+((e.clientX-r.left-r.width/2)*.09)+'px,'+((e.clientY-r.top-r.height/2)*.15)+'px)'
 }} onPointerLeave={e=>e.currentTarget.style.transform=''}>Explore work <ArrowDown/></a><button className="btn ghost" onClick={()=>open('cv')}><Download/>Download CV</button></div>
 </div></div>
 <div className="wrap heroFoot"><a href={home('work')} className="micro"><i/> Scroll to explore</a><button onClick={()=>open('ask')}><Sparkles size={18}/>Ask Martin</button></div>
 </section>
}
function getPage(){return window.page|| (location.hash.startsWith('#/')?location.hash.slice(2):'home')}
function App(){
 const [page,setPage]=useState(getPage),[mode,open]=useState<Mode>(''),[menu,toggle]=useState(false),[light,set]=useState(()=>{try{return localStorage.getItem('mkm')==='light'}catch{return false}})
 const project=projects.find(p=>p.id===page)
 useEffect(()=>{
  document.documentElement.dataset.theme=light?'light':'dark'
  try{localStorage.setItem('mkm',light?'light':'dark')}catch{/* optional */}
 },[light])
 useEffect(()=>{
  function change(){
   setPage(getPage());open('');toggle(false)
   requestAnimationFrame(()=>{const el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView({behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'})})
  }
  const keys=(e:KeyboardEvent)=>{
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open('search');toggle(false)}
   if(e.key==='Escape')toggle(false)
  }
  change();window.addEventListener('hashchange',change);window.addEventListener('keydown',keys)
  return()=>{window.removeEventListener('hashchange',change);window.removeEventListener('keydown',keys)}
 },[])
 useEffect(()=>{
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('appear');io.unobserve(e.target)}}))
  document.querySelectorAll('.feature,.roles,.impact').forEach(el=>io.observe(el))
  return()=>io.disconnect()
 },[page])
 return <>
 <a className="skip" href="#main" onClick={e=>{e.preventDefault();document.querySelector('main')?.focus()}}>Skip to content</a>
 <header><div className="wrap heading">
 <a href={home()} aria-label="Martin Munyua home" onClick={()=>toggle(false)}><img className="logo" src={asset('mkm.svg')} width="82" height="34" alt="MKM"/></a>
 <nav id="nav" className={menu?'open':''}>{nav.map(([name,id])=><a key={id} onClick={()=>toggle(false)} href={id==='resume'?route(id):home(id)}>{name}</a>)}</nav>
 <div className="row"><button className="search" aria-label="Quick search" onClick={()=>open('search')}><Search size={17}/><kbd>Ctrl K</kbd></button>
 <button aria-label="Switch theme" onClick={()=>set(!light)}>{light?<Moon size={20}/>:<Sun size={20}/>}</button>
 <a className="btn" onClick={()=>toggle(false)} href={home('contact')}>Let’s talk <ArrowUpRight/></a>
 <button aria-controls="nav" aria-expanded={menu} className="menu" aria-label="Menu" onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div>
 </div></header>
 <main key={page} id="main" tabIndex={-1}>
 {page==='home'?<><Hero open={open}/><Work/><Impact/><About/></>:page==='resume'?<Resume/>:project?<Case project={project}/>:<section className="wrap section case"><h1>404.</h1><p>That page isn’t here.</p><a className="link" href={home()}>Return home ↗</a></section>}
 </main>
 <Contact/>
 {page!=='home'&&<button className="ask" aria-label="Ask Martin" onClick={()=>open('ask')}><Sparkles/></button>}
 {mode&&<Tools key={mode} mode={mode} close={()=>open('')}/>}
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
