import {build} from 'esbuild'
import {readFileSync as read,writeFileSync as write,mkdirSync,copyFileSync} from 'node:fs'
import {join} from 'node:path'
const profile=JSON.parse(read('src/profile.json','utf8'))
const {projects}=await import('data:text/javascript;base64,'+read('src/work.ts','base64'))
const assets=['martin.webp','mkm.svg','Martin-Munyua-Executive.pdf','Martin-Munyua-ATS.pdf',...profile.credentials.filter(a=>a[3]).map(a=>a[3]+'.webp')]
const opts={entryPoints:['src/studio.tsx'],bundle:true,minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'}}
const dir='dist/portfolioo'
const url=profile.url, base=new URL(url).pathname
const schema=JSON.stringify({'@context':'https://schema.org','@type':'Person',name:profile.name,jobTitle:profile.role,url,image:url+'martin.webp',sameAs:[profile.github,profile.linkedin],worksFor:{'@type':'Organization',name:'Chantilly Schools'}})
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
function page(id,title,description,src,body,css){
 const link=id==='home'?url:url+id+'/'
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${escape(title)}</title><meta name="description" content="${escape(description)}">
 <link rel="canonical" href="${link}"><meta property="og:url" content="${link}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:image" content="${url}martin.webp">
 <link rel="icon" href="${src}"><script type="application/ld+json">${schema}</script>${css}</head>
 <body><div id="root"><h1>${escape(title)}</h1><p>${escape(description)}</p></div>${body}</body></html>`
}
const pages=[['home',profile.name+' | '+profile.role,profile.summary],['resume',profile.name+' | Curriculum vitae',profile.summary],...projects.map(p=>[p.id,p.title+' | Martin Munyua',p.summary])]
if(!process.argv.includes('--offline')){
 mkdirSync(dir,{recursive:true})
 await build({...opts,outdir:dir,splitting:true,format:'esm',chunkNames:'chunks/[name]-[hash]'})
 for(const name of assets)copyFileSync('site-assets/'+name,join(dir,name))
 const endpoint=process.env.PORTFOLIO_ENDPOINT||''
 if(endpoint&&!/^https:\/\/[a-zA-Z0-9.:-]+(\/[a-zA-Z0-9_-]+)*$/.test(endpoint))throw Error('Set an HTTPS API URL without a trailing slash')
 for(const [id,title,summary] of [...pages,['404','Page not found | Martin Munyua','Return to the portfolio.']]){
  const dest=id==='home'||id==='404'?dir:join(dir,id)
  mkdirSync(dest,{recursive:true})
  const body=`<script>window.page="${id}";window.endpoint="${endpoint}";window.ai=${!!endpoint&&process.env.PORTFOLIO_AI==='1'}</script><script type="module" src="${base}studio.js"></script>`
  write(join(dest,id==='404'?'404.html':'index.html'),page(id,title,summary,base+'mkm.svg',body,`<link rel="stylesheet" href="${base}studio.css">`))
 }
 write(dir+'/robots.txt','User-agent: *\nAllow: /\nSitemap: '+url+'sitemap.xml\n')
 write(dir+'/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(([id])=>'<url><loc>'+url+(id==='home'?'':id+'/')+'</loc></url>').join('')+'</urlset>')
 write(dir+'/.nojekyll','')
 console.log('Built',pages.length,'pages plus 404')
}else{
 const files={}
 for(const name of assets){
  const type=name.endsWith('.pdf')?'application/pdf':name.endsWith('.svg')?'image/svg+xml':'image/webp'
  files[name]='data:'+type+';base64,'+read('site-assets/'+name,'base64')
 }
 const {outputFiles}=await build({...opts,write:false,outfile:'app.js'})
 const js=outputFiles.find(f=>f.path.endsWith('.js')).text
 const css=outputFiles.find(f=>f.path.endsWith('.css')).text
 mkdirSync('dist/preview',{recursive:true})
 write('dist/preview/Martin-Munyua.html',page(...pages[0],files['mkm.svg'],'<script>window.portfolioAssets='+JSON.stringify(files)+';'+js+'</script>','<style>'+css+'</style>'))
}
