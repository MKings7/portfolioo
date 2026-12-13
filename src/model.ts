import profile from './profile.json'
import {projects} from './work'
export {profile as person, projects}
export type Project = typeof projects[number]
declare global {interface Window {portfolioAssets?: Record<string,string>; page?:string; endpoint?:string; ai?:boolean}}
export const offline=!!window.portfolioAssets
export const root=window.page?new URL(profile.url).pathname:'./'
export const asset=(s:string)=>window.portfolioAssets?.[s]??root+s
export const pdf=(name='Executive')=>asset('Martin-Munyua-'+name+'.pdf')
export const route=(id:string)=>offline||!window.page?'#/'+id:root+id+'/'
export const home=(id='home')=>offline||!window.page?'#'+id:root+'#'+id
export const stacks:Record<string,string[]>={
 whatsapp:['WhatsApp','Python webhook','Language model','Reply'],
 analytics:['SQL records','Pandas','Apps Script','Report'],
 support:['New request','Priority queue','Assignment','Email'],
 portal:['School data','REST API','WordPress','Family view'],
 school:['Teacher input','PHP','MySQL','Class report'],
 results:['Download','Process PDF','Sign','Email'],
 stock:['Issue item','PHP','MySQL','Stock report'],
 goals:['Goal','Self-review','Supervisor','Approval'],
 courses:['Course','React','PHP / MySQL','Certificate']
}
export const services=[
 ['Web applications','For teams juggling spreadsheets, I build a shared workspace with forms, records and reporting.','school'],
 ['AI integration','I connect routine customer enquiries to a conversational assistant on WhatsApp.','whatsapp'],
 ['Process automation','For administrators handling documents in batches, I automate file preparation and distribution.','results'],
 ['IT infrastructure','I help IT teams diagnose connectivity and support bottlenecks, plan upgrades and organise incident response.','support'],
 ['School systems','I help schools connect learner records and progress updates to a portal families can use.','portal'],
 ['Data & reporting','I turn recurring management reports into dashboards that highlight patterns by date and class.','analytics'],
 ['Google Workspace','I help school IT teams organise staff accounts, access and reporting workflows using Workspace and Apps Script.','analytics'],
 ['Technical training','I coach developers and train staff to use digital tools with guided exercises and progress tracking.','courses']
]
export const areas=[
 ['Frontend','React, JavaScript, HTML, CSS, TypeScript','Interfaces for support teams and learners. This portfolio uses React and TypeScript.','support','courses'],
 ['Backend','PHP, Python, Laravel','Application logic and document handling. The school system uses PHP and results processing uses Python.','school','results'],
 ['Databases','MySQL, SQL','Linked records for school administration and stock movements.','stock','school'],
 ['AI','Language models, WhatsApp Business API, webhooks','Processing incoming questions and returning answers through WhatsApp.','whatsapp'],
 ['Infrastructure','Starlink, Windows Server, Linux, Active Directory, Google Workspace','Campus connectivity, identity management and IT operations at Chantilly Schools.','support'],
 ['Data','Pandas, NumPy, SQL, Excel','Data preparation and trend analysis. The dashboard combines Pandas with SQL.','analytics'],
 ['Automation','Selenium, Apps Script, APIs','Repeatable browser tasks and scheduled reporting.','results','analytics']
]
