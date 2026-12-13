import {useState} from 'react'
import {ArrowUpRight,Download,Printer} from 'lucide-react'
import {asset,pdf,person as p,areas,services,projects,route,home} from './model'
export function Downloads(){
 return <div className="row">{['Executive','ATS'].map(n=><a className={'btn '+(n==='ATS'?'ghost':'')} key={n} download={'Martin-Munyua-'+n+'.pdf'} href={pdf(n)}><Download/> {n} CV</a>)}</div>
}
function Credentials({all=false}){
 const [q,search]=useState(''),[issuer,filter]=useState('')
 const result=p.credentials.filter(a=>(!issuer||a[1]===issuer)&&a.join(' ').toLowerCase().includes(q.toLowerCase()))
 return <section id="credentials"><h3>Credentials & learning</h3>
 {!all&&<div className="row"><input type="search" aria-label="Search credentials" placeholder="Find a credential" value={q} onChange={e=>search(e.target.value)}/><select aria-label="Issuer" value={issuer} onChange={e=>filter(e.target.value)}><option value="">All organisations</option>{Array.from(new Set(p.credentials.map(a=>a[1]))).map(v=><option key={v}>{v}</option>)}</select></div>}
 <div className="badges">{result.map(([title,org,date,image,skill])=><div key={title}>{image&&<img loading={all?'eager':'lazy'} src={asset(image+'.webp')} alt="" width="54" height="54"/>}<div><b>{title}</b><small>{org} · {date}</small><small>{skill}</small></div></div>)}</div>
 {!result.length&&<p>No matching credentials.</p>}</section>
}
function Roles({all=false}){
 return <div className="roles">{p.roles.map(r=><details key={r.org} open={all||r===p.roles[0]}><summary><span className="micro">{r.date}</span><strong>{r.org}</strong>{r.title}</summary>
 <ul>{r.items.map(t=><li key={t}>{t}</li>)}</ul></details>)}</div>
}
export function Resume(){
 return <article className="wrap section resume"><div className="micro">{p.city} / Curriculum vitae</div>
 <h1>{p.name}</h1><h3>{p.role}</h3><p>{p.summary}</p><p><a href={'mailto:'+p.email}>{p.email}</a> · {p.phone} · <a href={p.linkedin}>LinkedIn</a> · <a href={p.github}>GitHub</a></p>
 <div className="row"><Downloads/><button className="btn ghost" onClick={()=>window.print()}><Printer/> Print</button></div>
 <div className="row tabs">{['Experience','Skills','Projects','Education','Credentials'].map(t=><button key={t} onClick={()=>document.getElementById(t.toLowerCase())?.scrollIntoView()}>{t}</button>)}</div>
 <section id="experience"><h2>Experience</h2><Roles all/></section>
 <section id="skills"><h2>Skills</h2>{p.skills.map(([cat,t])=><p key={cat}><b>{cat}</b> · {t}</p>)}</section>
 <section id="projects"><h2>Selected projects</h2>{p.featured.map(([title,t])=><p key={title}><b>{title}</b> · {t}</p>)}</section>
 <section id="education"><h2>Education</h2>{p.education.map(([title,s,y,g])=><p key={s}><b>{y} · {title}</b><br/>{s} · {g}</p>)}</section>
 <Credentials all/></article>
}
const stats=[['30×','Network capacity','10 Mbps to 300 Mbps across a three-building campus.',10,300],['60%','Fewer unresolved tickets','A shared queue and preventive maintenance reduced the backlog.',100,40],['45%','More parent engagement','Families gained a single place to check school news and progress.',100,145],['40%','Fewer paper forms','Staff moved administrative processes online.',100,60]] as const
export function Impact(){
 const [i,set]=useState(0)
 const [v,label,story,a,b]=stats[i]
 return <section className="band"><div className="wrap section split">
 <div><div className="micro">Chantilly Schools / Impact</div><h2>In numbers<span>.</span></h2>
 <div className="tabs row">{stats.map(([n,l],j)=><button key={n} aria-label={l} aria-pressed={j===i} onClick={()=>set(j)}>{['Network','Tickets','Families','Paper'][j]}</button>)}</div></div>
 <div aria-live="polite" className="impact"><strong>{v}</strong><h3>{label}</h3><p>{story}</p>
 {[a,b].map((n,j)=><div key={j} className="stat"><small>{j?'After':'Before'}</small><i style={{width:(100*n/Math.max(a,b))+'%'}}/><b>{n}{i?'':' Mbps'}</b></div>)}
 <small>{i?'Relative comparison · baseline = 100':'Campus network throughput'}</small></div>
 </div></section>
}
export function About(){
 const [i,set]=useState(0)
 const [tool,selectTool]=useState('')
 const [name,tools,description,...links]=areas[i]
 const direct=projects.filter(p=>p.stack.toLowerCase().split(' · ').includes(tool.toLowerCase()))
 const [show,toggle]=useState(false)
 return <>
 <section id="expertise" className="wrap section split"><div><div className="micro">Technology</div><h2>Expertise<span>.</span></h2><div className="tabs row">{areas.map(([s],k)=><button key={s} aria-pressed={i===k} onClick={()=>{set(k);selectTool('')}}>{s}</button>)}</div></div>
 <div><h3>{name}</h3><p>{description}</p><div className="tabs row">{tools.split(', ').map(s=><button key={s} aria-pressed={tool===s} onClick={()=>selectTool(tool===s?'':s)}>{s}</button>)}</div>
 <div aria-live="polite"><div className="micro tech">{direct.length?'Projects using '+tool:tool?'Related work in '+name:'Related projects'}</div>
 {(direct.length?direct.map(p=>p.id):links).map(l=><a className="line" key={l} href={route(l)}>{projects.find(p=>p.id===l)?.title}<ArrowUpRight/></a>)}</div></div></section>
 <section id="about" className="band"><div className="wrap section split">
 <div><h2>About me<span>.</span></h2><p>I’m based in Nairobi, Kenya. My work spans campus networks, web applications and staff training. I also mentor developers from their first code review through deployment.</p><a href={route('resume')} className="link">Explore my CV <ArrowUpRight/></a></div>
 <Roles/>
 </div></section>
 <section id="services" className="wrap section split"><div><div className="micro">Consultancy</div><h2>Services<span>.</span></h2></div>
 <div>{services.map(([name,text,id])=><details key={name}><summary>{name}</summary><p>{text}</p><div className="row"><a className="link" href={route(id)}>Related project ↗</a><a className="link" href={home('contact')}>Get in touch ↗</a></div></details>)}</div>
 </section>
 <div className="wrap"><button className="line" onClick={()=>toggle(!show)} aria-expanded={show}>Credentials & professional learning <span>{show?'−':'+'}</span></button>{show&&<Credentials/>}</div></>
}
