"""Optional sidecar. Put behind an HTTPS reverse proxy. Never serve this directory."""
import os,time,threading,json,ssl,smtplib,re
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from email.message import EmailMessage
from urllib.request import Request,urlopen
from pathlib import Path
from collections import deque
env=os.environ
profile=json.loads((Path(__file__).resolve().parents[1]/'src/profile.json').read_text(encoding='utf8'))
origin=env.get('SITE_ORIGIN','https://mkings7.github.io')
hits=deque(maxlen=500)
lock=threading.Lock()
def limit(ip,path):
 now=time.monotonic()
 with lock:
  while hits and hits[0][0]<now-60:hits.popleft()
  if len(hits)>=100 or sum(1 for _,a,b in hits if (a,b)==(ip,path))>=(4 if path=='/contact' else 20):return False
  hits.append((now,ip,path))
 return True

def deliver(d):
 fields=['Name','Email','Organisation','Budget','Project','Message']
 if d.get('website') or any(not isinstance(d.get(n,''),str) or len(d.get(n,''))>(1200 if n=='Message' else 100) for n in fields):raise ValueError()
 if any(not d.get(n,'').strip() for n in ['Name','Project','Message']):raise ValueError()
 if not re.fullmatch(r'[a-zA-Z0-9_.+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}',d.get('Email','')):raise ValueError()
 m=EmailMessage()
 m['From']=env['SMTP_FROM']
 m['To']=profile['email']
 m['Reply-To']=d['Email']
 m['Subject']='Portfolio enquiry'
 m.set_content('\n'.join(k+' — '+d.get(k,'') for k in fields))
 with smtplib.SMTP_SSL(env['SMTP_HOST'],int(env.get('SMTP_PORT','465')),context=ssl.create_default_context(),timeout=10) as smtp:
  smtp.login(env['SMTP_USER'],env['SMTP_PASSWORD'])
  return {'accepted':not bool(smtp.send_message(m))}

def classify(d):
 q=d['question'];topics=d['topics']
 if not isinstance(q,str) or len(q)>250 or not isinstance(topics,list) or len(topics)>30 or any(not isinstance(t,str) or len(t)>110 for t in topics):raise ValueError()
 endpoint=env['AI_ENDPOINT']
 if not endpoint.startswith('https://'):raise ValueError()
 body={'model':env['AI_MODEL'],'messages':[{'role':'system','content':'Select the zero-based index of the closest topic. Return only its integer index or -1 for no match.'},{'role':'user','content':json.dumps({'topics':topics,'question':q})}]}
 req=Request(endpoint,data=json.dumps(body).encode(),headers={'Authorization':'Bearer '+env['AI_KEY'],'Content-Type':'application/json'})
 with urlopen(req,timeout=6) as r:idx=int(json.load(r)['choices'][0]['message']['content'])
 return {'index':idx if 0<=idx<len(topics) else -1}

class API(BaseHTTPRequestHandler):
 def reply(self,status,result=None):
  self.send_response(status)
  self.send_header('Access-Control-Allow-Origin',origin)
  self.send_header('Access-Control-Allow-Headers','Content-Type')
  self.send_header('Access-Control-Allow-Methods','POST, OPTIONS')
  self.send_header('Content-Type','application/json')
  self.end_headers()
  if result is not None:self.wfile.write(json.dumps(result).encode())
 def do_OPTIONS(self):self.reply(204)
 def do_POST(self):
  if self.headers.get('Origin')!=origin or self.headers.get_content_type()!='application/json':return self.reply(403)
  if self.path not in ['/contact','/ask']:return self.reply(404)
  if not limit(self.client_address[0],self.path):return self.reply(429)
  try:
   n=int(self.headers.get('Content-Length','0'))
   if not 0<n<=10000:return self.reply(413)
   d=json.loads(self.rfile.read(n))
   if not isinstance(d,dict):raise ValueError()
   result=(deliver if self.path=='/contact' else classify)(d)
  except (ValueError,TypeError):return self.reply(400)
  except Exception:return self.reply(503,{'accepted':False})
  self.reply(200,result)
if __name__=='__main__':ThreadingHTTPServer(('127.0.0.1',8787),API).serve_forever()
