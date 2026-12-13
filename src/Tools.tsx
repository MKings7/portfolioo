import {useState,useEffect,useRef} from 'react'
import {X,ArrowUpRight,Send,Copy,ArrowUp} from 'lucide-react'
import {home,route,person as p,projects,services,areas} from './model'
import {Downloads} from './Profile'
const links=[['Work',home('work')],['Services',home('services')],['Experience',home('about')],['Technical skills',home('expertise')],['Contact',home('contact')],['CV & credentials',route('resume')],...projects.map(q=>[q.title,route(q.id),q.stack+' '+q.category])]
const answers=[
 ['What has Martin built?','built build project work applications portfolio', 'Explore nine projects, including a parent portal, reporting dashboard, support desk and staff training platform.','Explore work',home('work')],
 ['Which technologies does he use?','technology tech stack languages tools skills technologies',p.skills.map(a=>a[1]).join(' · '),'Explore expertise',home('expertise')],
 ['Tell me about his leadership','leader leadership lead experience chantilly network career school manager infrastructure',p.summary+' '+p.roles[0].items[0],'Experience',home('about')],
 ['What AI projects has he built?','ai assistant artificial intelligence chatbot whatsapp automation',projects[0].build,'WhatsApp assistant',route('whatsapp')],
 ['How can he help my business?','help organisation business consulting services hire consultancy company',services.map(a=>a[0]).join(', ')+'.','Services',home('services')],
 ['Can I download a CV?','cv resume download education qualifications credentials certificate degree certification','The digital CV includes education, credentials and both PDF editions.','Open CV',route('resume')],
 ['How do I contact him?','contact email phone reach linkedin whatsapp number booking talk',p.email+' · '+p.phone,'Contact',home('contact')],
 ...projects.map(q=>[q.title,q.title+' '+q.stack,q.build+' '+q.outcome,'View case study',route(q.id)]),
 ...areas.map(([name,t,desc])=>[name,t,desc,'Expertise',home('expertise')])
]
function match(q:string){
 const exact=answers.findIndex(a=>a[0].toLowerCase()===q.trim().toLowerCase())
 if(exact>=0)return exact
 if(/\bai\b/i.test(q)&&/project/i.test(q))return 3
 const words=q.toLowerCase().match(/[a-z0-9]+/g)||[]
 const ranked=answers.map((a,i)=>({i,s:words.filter(w=>a[1].toLowerCase().split(/[^a-z0-9]+/).includes(w)).length})).sort((a,b)=>b.s-a.s)
 return ranked[0].s?ranked[0].i:-1
}
export type Mode='search'|'ask'|'cv'|''
export function Tools({mode,close}:{mode:Mode,close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null),[q,set]=useState(''),[busy,wait]=useState(false)
 const [log,add]=useState<[string,number][]>([])
 useEffect(()=>{const d=ref.current!;d.showModal();return()=>d.close()},[])
 useEffect(()=>{ref.current?.querySelector('.transcript')?.lastElementChild?.scrollIntoView({block:'nearest'})},[log])
 const results=links.filter(a=>a.join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 async function ask(text:string){
  if(busy||!text.trim())return
  set('');let i=match(text)
  if(window.ai&&window.endpoint){
   wait(true)
   try{
    const resp=await fetch(window.endpoint+'/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:text,topics:answers.map(a=>a[0])}),signal:AbortSignal.timeout(8000)})
    const n=(await resp.json()).index
    if(Number.isInteger(n)&&answers[n])i=n
   }catch{/* Local fallback */}
   wait(false)
  }
  add(old=>[...old,[text,i]])
 }
 return <dialog aria-labelledby="dialogtitle" ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current||(e.target as HTMLElement).closest('a'))close()}}>
 <div className="panel"><div className="heading"><h3 id="dialogtitle">{mode==='cv'?'Choose your CV':mode==='ask'?'Ask Martin':'Quick search'}</h3><button aria-label="Close" onClick={close}><X/></button></div>
 {mode==='cv'?<><p>Two pages with selected projects and a portrait, or one text-first page for applicant tracking systems.</p><Downloads/><a className="link" href={route('resume')}>Read the digital CV ↗</a></>:mode==='search'?<>
 <input type="search" placeholder="Search pages, projects or tools" aria-label="Search site" autoFocus value={q} onChange={e=>set(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&results.length)ref.current?.querySelector('a')?.click()}}/>
 {q.toLowerCase()==='mkm'&&<p>✦ You found the maker’s mark. The wave is drawn from 48 rows of moving points.</p>}
 {results.map(([name,href])=><a className="line" href={href} key={name}>{name}<ArrowUpRight/></a>)}{!results.length&&<p>No results. Try Python or CV.</p>}</>:<>
 <small>{window.ai?'AI topic matching with local answers':'Local portfolio guide · No live chat'}</small>
 <div className="transcript" aria-live="polite">{log.map(([text,i],k)=><div key={k}><b>{text}</b><p>{answers[i]?.[2]||'I don’t have a portfolio entry for that. You can ask Martin directly.'}</p><a href={answers[i]?.[4]||home('contact')} className="link">{answers[i]?.[3]||'Contact Martin'} ↗</a></div>)}</div>
 <form onSubmit={e=>{e.preventDefault();ask(q)}}><input aria-label="Question" placeholder="Ask about Martin’s work…" maxLength={250} value={q} onChange={e=>set(e.target.value)} autoFocus/><button aria-label="Ask question" disabled={busy}>{busy?'…':<Send/>}</button></form>
 <div className="row tabs">{answers.slice(0,7).map(([question])=><button key={question} disabled={busy} onClick={()=>ask(question)}>{question}</button>)}</div></>}
 </div></dialog>
}
export function Contact(){
 const [status,report]=useState(''),[copied,set]=useState(''),[busy,wait]=useState(false),[draft,save]=useState('')
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  const form=e.currentTarget,data=Object.fromEntries(new FormData(form))
  const body=Object.entries(data).filter(([k,v])=>v&&k!=='website').map(([k,v])=>k+' — '+v).join('\n')
  if(data.website)return
  if(!String(data.Name).trim()||String(data.Message).trim().length<5){report('Please enter your name and a message of at least five characters.');return}
  const url='mailto:'+p.email+'?subject='+encodeURIComponent('Project enquiry · '+data.Project)+'&body='+encodeURIComponent(body)
  if(!window.endpoint){report('Send the draft in your email app. Your message stays here if it doesn’t open.');save(url);location.href=url;return}
  wait(true);report('Sending…')
  try{
   const r=await fetch(window.endpoint+'/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(18000)})
   if(!r.ok||!(await r.json()).accepted)throw Error()
   report('The mail server accepted your message.');form.reset();save('')
  }catch{report('Delivery could not be confirmed. Your message is still here.');save(url)}finally{wait(false)}
 }
 return <footer id="contact"><div className="wrap section split">
 <div><div className="micro">Contact</div><h2>Have a project<br/>in mind<span>?</span></h2>
 <div className="row"><a href={'mailto:'+p.email}>{p.email}</a><button aria-label="Copy email" onClick={async()=>{try{await navigator.clipboard.writeText(p.email);set('Copied')}catch{set('Select the email address to copy it.')}}}><Copy size={17}/></button><small role="status">{copied}</small></div>
 <div className="row"><a href={'https://wa.me/'+p.phone.replace(/\D/g,'')}>WhatsApp ↗</a><a href={p.linkedin}>LinkedIn ↗</a><a href={p.github}>GitHub ↗</a></div></div>
 <form onSubmit={submit} onChange={()=>{save('');report('')}}>
 {['Name','Email','Organisation','Budget'].map((n,i)=><label key={n}>{n}{i>1?' (optional)':''}<input type={i===1?'email':'text'} name={n} required={i<2} maxLength={100} pattern={i===0?'.*\\S.*':undefined}/></label>)}
 <input name="website" tabIndex={-1} autoComplete="off" hidden/>
 <label>Project type<select name="Project">{services.map(([name])=><option key={name}>{name}</option>)}<option>Other</option></select></label>
 <label>Message<textarea required name="Message" minLength={5} maxLength={1200}/></label>
 <button className="btn" disabled={busy}>{busy?'Sending…':window.endpoint?'Send enquiry':'Open email draft'} <ArrowUpRight/></button>
 <small role="status">{status}</small>{draft&&<a href={draft}>Open draft again ↗</a>}</form></div>
 <div className="wrap heading bottom"><small>© {new Date().getFullYear()} {p.name}</small><button onClick={()=>window.scrollTo(0,0)}>Back to top <ArrowUp size={16}/></button></div></footer>
}
