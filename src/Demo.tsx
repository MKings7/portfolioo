import {useState,useEffect} from 'react'
import {CheckCheck,Send,RotateCcw,Headset,MessageCircle,ChartNoAxesCombined} from 'lucide-react'
import {stacks} from './model'

const replies=[
 ['When is open day?','Friday at 9 am in the main hall. Families are welcome.'],
 ['What should I bring?','Please bring a notebook and your appointment slip.'],
 ['Where do I check results?','Open the parent portal and select Academic reports.']
]
function Chat(){
 const [log,set]=useState([0])
 const [busy,wait]=useState(false)
 useEffect(()=>{if(busy){const t=setTimeout(()=>wait(false),680);return()=>clearTimeout(t)}},[busy])
 return <div className="chat"><h3><MessageCircle/> School assistant</h3><small>Simulated AI · Fictional messages</small>
 <div aria-live="polite">{log.map((i,k)=><div key={k}><p>{replies[i][0]} <CheckCheck size={15}/></p><p>{busy&&k===log.length-1?'Typing…':replies[i][1]}</p></div>)}</div>
 {replies.map(([q],i)=><button key={q} disabled={busy} onClick={()=>{set([...log.slice(-1),i]);wait(true)}}>{q} <Send size={14}/></button>)}</div>
}
function Chart(){
 const [term,set]=useState(0),[metric,choose]=useState(0),[week,inspect]=useState(5)
 const values=[[[88,92,90,94,93,96],[5,3,4,3,1,2]],[[95,91,94,96,98,97],[3,5,3,2,1,1]]][term][metric]
 return <div><h3><ChartNoAxesCombined/> Class trends</h3>
 <div className="row"><select aria-label="Date range" value={term} onChange={e=>set(+e.target.value)}><option value="0">Jan – Feb</option><option value="1">May – Jun</option></select>
 <select aria-label="Measure" value={metric} onChange={e=>choose(+e.target.value)}><option value="0">Attendance</option><option value="1">Behaviour</option></select></div>
 <h4 aria-live="polite">Week {week+1} · {values[week]}{metric?' incidents':'% present'}</h4>
 <div className="bars">{values.map((n,i)=><button key={i} aria-pressed={week===i} onClick={()=>inspect(i)}><b>{n}</b><i style={{height:(metric?n*13:n*.77)+'%'}}/>W{i+1}</button>)}</div></div>
}
function Desk(){
 const [list,set]=useState([{name:'Network access',owner:'Alex',level:'High',state:'Open'},{name:'Printer setup',owner:'Sam',level:'Normal',state:'Active'}])
 const states=['Open','Active','Closed']
 return <div><h3><Headset/> Support desk</h3><p aria-live="polite">{states.map(s=>list.filter(t=>t.state===s).length+' '+s).join('   /   ')}</p>
 <form onSubmit={e=>{e.preventDefault();const input=e.currentTarget.elements.namedItem('issue') as HTMLInputElement;if(input.value.trim()){set([{name:input.value.trim(),owner:'Unassigned',level:'Normal',state:'Open'},...list]);input.value=''}}}>
 <input required name="issue" aria-label="Ticket title" placeholder="Describe a sample issue" maxLength={55}/><button>Create ticket</button></form>
 {list.map((item,i)=><div className="record" key={i}><b>#{list.length-i} · {item.name}</b><div className="row">
 {(['owner','level','state'] as const).map((key,j)=><select key={key} aria-label={item.name+' '+key} value={item[key]} onChange={e=>set(list.map((t,k)=>k===i?{...t,[key]:e.target.value}:t))}>{[['Unassigned','Alex','Sam'],['Low','Normal','High'],states][j].map(v=><option key={v}>{v}</option>)}</select>)}
 </div></div>)}</div>
}
function Stock(){
 const [list,set]=useState([['Keyboards',5],['Adapters',2]] as [string,number][])
 return <div><h3>Stock register</h3><form onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget),n=String(data.get('name')).trim();if(n){set([[n,Number(data.get('qty'))],...list]);e.currentTarget.reset()}}}>
 <input required name="name" placeholder="Item" aria-label="Item" maxLength={35}/><input name="qty" type="number" min="1" max="999" defaultValue="1" required aria-label="Quantity"/><button>Add product</button></form>
 {list.map(([name,n],i)=><div className="record" key={i}><b aria-live="polite">{name} · {n} {n<3?'· Low stock':''}</b><div className="row">{[-1,1].map(d=><button key={d} disabled={n+d<0} onClick={()=>set(list.map((a,j)=>j===i?[name,n+d]:a))}>{d<0?'Issue one':'Restock'}</button>)}</div></div>)}</div>
}
function Results(){
 const [step,set]=useState(0)
 useEffect(()=>{if(step&&step<=4){const id=setTimeout(()=>set(step+1),850);return()=>clearTimeout(id)}},[step])
 return <div><h3>Results batch · 12 slips</h3>
 {stacks.results.map((s,i)=><div className="record" key={s}>{i+1}. {s} · {step>i+1?'12 / 12':step===i+1?'Processing…':'Waiting'}</div>)}
 <p role="status">{step===5?'Simulation complete · 12 processed, 0 errors. No emails sent.':'Simulation only · No external connections.'}</p>
 <button disabled={step>0&&step<5} onClick={()=>set(1)}>Run simulation</button></div>
}
function School(){
 const [q,search]=useState(''),[checked,set]=useState([true,false,true]),[index,view]=useState(0)
 const names=['Avery','Jo','Kai'],grades=[[84,71],[78,85],[89,74]]
 return <div><h3>Class register</h3><input aria-label="Search learners" placeholder="Find a learner" value={q} onChange={e=>search(e.target.value)}/>
 <p>{checked.filter(Boolean).length} / 3 present</p>
 {names.map((n,i)=>n.toLowerCase().includes(q.toLowerCase())&&<div key={n} className="record row"><label><input type="checkbox" checked={checked[i]} onChange={()=>set(checked.map((v,k)=>k===i?!v:v))}/> {n} present</label><button onClick={()=>view(i)}>View report</button></div>)}
 <p aria-live="polite">{names[index]} · Maths {grades[index][0]}% · English {grades[index][1]}%</p></div>
}
function Flow({id}:{id:string}){
 const [i,set]=useState(0)
 const [title,...steps]=({courses:['Staff induction','Welcome to the course. Start with your account settings.','Lesson 1 · Check your recovery information.','Lesson 2 · Organise shared documents by team.','Course complete · Sample certificate earned'],goals:['Goal review','Draft · Complete two training modules','Self-review submitted · 2 of 2 modules','Supervisor review complete','Approved · Goal met'],portal:['Family portal','Announcements · Library day is Friday.','Attendance · 19 out of 20 days present.','Academic reports · Science 85%, English 79%.']} as Record<string,string[]>)[id]
 return <div><h3>{title}</h3><p role="status">{steps[i]}</p><progress value={i+1} max={steps.length}/><div className="row">{steps.map((s,k)=><button key={s} aria-pressed={k===i} disabled={id!=='portal'&&k>i+1} onClick={()=>set(k)}>{id==='portal'?s.split(' ·')[0]:k===i+1?'Next step':k+1}</button>)}</div></div>
}
export default function Demo({id}:{id:string}){
 const [key,reset]=useState(0)
 const Component=({whatsapp:Chat,analytics:Chart,support:Desk,school:School,stock:Stock,results:Results} as Record<string,()=>React.JSX.Element>)[id]
 return <div className={'demo '+id}><div className="demoTop">Interactive demo · Sample data<button onClick={()=>reset(key+1)} aria-label="Reset demo"><RotateCcw size={17}/></button></div>
 <div key={key}>{Component?<Component/>:<Flow id={id}/>}</div></div>
}
