import {lazy,Suspense,useEffect,useState} from 'react'
import {ArrowUpRight,ArrowLeft,ArrowRight} from 'lucide-react'
import {home,route,projects,stacks,person,type Project} from './model'
const Demo=lazy(()=>import('./Demo'))
export function Work(){
 const [filter,set]=useState('Featured')
 const list=filter==='Featured'?projects.slice(0,3):projects.filter(p=>filter==='All'||p.category===filter)
 return <section id="work" className="wrap section">
 <div className="heading"><h2>Selected work<span>.</span></h2><div className="row tabs">{['Featured','Automation','Data','Web apps','All'].map(t=><button key={t} aria-pressed={filter===t} onClick={()=>set(t)}>{t}</button>)}</div></div>
 {list.map((p,i)=>i<3?<article key={p.id} className="feature"><div>
 <div className="micro">0{projects.indexOf(p)+1} / {p.category}</div>
 <h3><a href={route(p.id)}>{p.title}</a></h3><p>{p.summary}</p>
 <div className="tech">{p.stack}</div><a href={route(p.id)} className="link">Read case study <ArrowUpRight/></a>
 </div><Suspense fallback={<p>Loading demo…</p>}><Demo id={p.id}/></Suspense></article>:<a key={p.id} className="line" href={route(p.id)}>{p.title}<ArrowUpRight/></a>)}
 {filter==='Featured'&&<button className="btn ghost" onClick={()=>set('All')}>Show six more projects <ArrowRight/></button>}
 </section>
}
export function Case({project:p}:{project:Project}){
 const [progress,set]=useState(0)
 useEffect(()=>{
  const update=()=>set(Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))
  window.addEventListener('scroll',update);update();return()=>window.removeEventListener('scroll',update)
 },[])
 const related=projects.filter(q=>q!==p).sort((a,b)=>Number(b.category===p.category)-Number(a.category===p.category)).slice(0,2)
 return <article className="wrap section case">
 <div className="progress" style={{transform:'scaleX('+progress+')'}}/>
 <a className="link" href={home('work')}><ArrowLeft/> Work</a>
 <h1>{p.title}</h1><p className="lead">{p.summary}</p>
 <div className="feature"><div><h3>The challenge</h3><p>{p.problem}</p><h3>My approach</h3><p>{p.build}</p><div className="tech">{p.stack}</div></div>
 <Suspense fallback={<p>Loading demo…</p>}><Demo id={p.id}/></Suspense></div>
 <h2>How it works<span>.</span></h2>
 <ol>{stacks[p.id].map((s,i)=><li key={s}><span>0{i+1}</span> {s}</li>)}</ol>
 <h3>Outcome</h3><p className="lead">{p.outcome}</p>
 <a className="btn" href={home('contact')}>Discuss a similar project <ArrowUpRight/></a>
 <h3>Related work</h3>{related.map(q=><a key={q.id} className="line" href={route(q.id)}>{q.title} <ArrowUpRight/></a>)}
 <a className="link" href={person.github}>Developer profile on GitHub <ArrowUpRight/></a>
 </article>
}
