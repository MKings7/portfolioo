"""Generate the two public A4 editions from the same data as the website."""
import json, math, os
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image
os.chdir(Path(__file__).resolve().parents[1])
p=json.loads(Path('src/profile.json').read_text(encoding='utf8'))
fonts=Path(os.getenv('CV_FONTS','C:/Windows/Fonts'))
for name,file in [('R','segoeui'),('B','segoeuib'),('M','consola')]:
 fm.registerFont(TTFont(name,fonts/(file+'.ttf')))
ink='#101a2e';muted='#42516a';blue='#204dd8';ice='#a6c9ff';white='#ffffff'
def box(x,y,w,h,col):
 c.setFillColor(col);c.rect(x,842-y-h,w,h,fill=1,stroke=0)
def text(x,y,s,size=10,font='R',col=ink,w=520,lh=None,link=None):
 for line in simpleSplit(s,font,size,w):
  assert x+fm.stringWidth(line,font,size)<591 and y<829,(line,x,y)
  c.setFillColor(col);c.setFont(font,size);c.drawString(x,842-y,line)
  if link:c.linkURL(link,(x,840-y,x+fm.stringWidth(line,font,size),844-y+size),relative=0)
  y+=lh or size*1.4
 return y
def label(x,y,s):
 box(x,y-7,13,2,blue);text(x+21,y,s.upper(),9,'M',blue)
def footer(n):
 box(35,794,525,.6,'#cdd6e6')
 text(35,814,p['url'][8:],9,'M',blue,link=p['url'])
 text(405,814,'MKM   /   CV     0%d  —  02'%n,9,'M',muted)
 c.showPage()
def mast(h):
 box(0,0,595,h,'#0b1427')
 for j in range(29):
  for i in range(94):
   x=234+i*4
   y=h*.54+42*math.sin(i*.062+j*.047)+j*2.7-32
   if 0<y<h-1:
    c.setFillColor(['#244abe','#356dff','#97c6ff'][j%3]);c.circle(x,842-y,.24+i*.007,stroke=0,fill=1)
def start(file):
 global c
 c=Canvas('site-assets/'+file+'.pdf',pagesize=(595,842))
 c.setTitle(p['name']+' | '+p['role']);c.setAuthor(p['name'])
start('Martin-Munyua-Executive')
mast(190)
text(35,35,'MKM    /    NAIROBI, KENYA',10,'M',ice)
text(33,84,'Martin Kimiti',40,'B',white)
text(33,128,'Munyua',44,'B',white)
text(35,163,p['role'],14,'B',ice)
c.saveState();c.setFillColor('#356dff');c.circle(471,745,75,fill=1,stroke=0)
path=c.beginPath();path.circle(471,745,71);c.clipPath(path,stroke=0)
from io import BytesIO
photo=BytesIO()
Image.open('site-assets/martin.webp').convert('RGB').resize((480,562)).save(photo,'JPEG',quality=91)
c.drawImage(ImageReader(photo),400,651,142,166)
c.restoreState()
box(0,190,595,73,'#eaf1ff')
for x,v,k in [(35,'30×','NETWORK CAPACITY'),(216,'300+','STUDENTS SERVED'),(394,'60%','FEWER OPEN TICKETS')]:
 text(x,225,v,23,'B',blue);text(x,245,k,8.7,'M',muted)
label(35,294,'Profile')
y=text(35,319,p['summary'],11,'R',ink,317,16)
label(35,393,'Professional experience')
y=422
for role in p['roles']:
 text(35,y,role['org'],15,'B');text(243,y,role['date'],8.5,'M',muted)
 y=text(35,y+18,role['title'],10,'B',blue)+5
 for item in role['items']:
  box(36,y-6,4,4,blue)
  y=text(48,y,item,10.4,'R',ink,300,14.6)+7
 y+=12
assert y<824,y
box(365,286,.6,486,'#d5deeb')
label(381,294,'Contact')
y=319
for s,url in [(p['email'],'mailto:'+p['email']),(p['phone'],'tel:'+p['phone'].replace(' ','')),(p['github'][8:],p['github']),(p['linkedin'][8:],p['linkedin'])]:
 y=text(381,y,s,10,'R',blue,177,19,url)
label(381,416,'Technical expertise')
y=442
for title,skills in p['skills']:
 y=text(381,y,title,10.5,'B')+2
 y=text(381,y,skills,10,'R',muted,177,14)+10
label(381,663,'Professional focus')
text(381,689,'School technology, network operations, software development, staff training and AI-assisted automation.',10.5,'R',muted,172,15)
footer(1)
mast(110)
text(35,32,'MKM   /   MARTIN KIMITI MUNYUA',10,'M',ice)
text(34,79,'Selected work',31,'B',white)
for i,(title,s) in enumerate(p['featured']):
 x=35+i%2*270;y=143+i//2*117
 text(x,y,'0'+str(i+1)+'   /',10,'M',blue)
 text(x,y+21,title,13,'B')
 text(x,y+41,s,10.3,'R',muted,245,14.6)
box(35,365,525,1,'#cad5e7')
label(35,392,'Education')
for i,(title,school,date,grade) in enumerate(p['education']):
 y=419+i*48
 text(35,y,date,11,'M',blue);text(90,y,title,12,'B')
 text(90,y+17,school+'   /   '+grade,10,'R',muted,465)
box(35,550,525,1,'#cad5e7')
label(35,578,'Certifications & professional learning')
for i,(title,issuer,date,_,skill) in enumerate(p['credentials']):
 x=35+i//5*270;y=606+i%5*39
 text(x,y,title,10.5,'B')
 text(x,y+14,issuer+'   /   '+date,9,'R',muted,250)
footer(2)
c.save()
start('Martin-Munyua-ATS')
text(36,48,p['name'],23,'B')
text(36,71,p['role']+'  |  '+p['city'],12,'B')
text(36,91,p['email']+'  |  '+p['phone']+'  |  '+p['linkedin'][8:],10)
text(36,107,p['url']+'  |  '+p['github'],10)
def section(y,s):
 text(36,y,s.upper(),11,'B',blue);box(36,y+5,520,.6,'#acbbd1');return y+21
y=section(134,'Profile')
y=text(36,y,p['summary'],10.5)
y=section(y+9,'Professional experience')
for role in p['roles']:
 y=text(36,y,role['org']+'  |  '+role['title'].replace('·',',')+'  |  '+role['date'],10.6,'B')+2
 for item in role['items']:y=text(36,y,'- '+item,10,'R',ink,522,13.5)+3
 y+=5
y=section(y+5,'Technical skills')
for title,skills in p['skills']:y=text(36,y,title+'  |  '+skills,10)
y=section(y+10,'Selected projects')
for title,s in p['featured']:y=text(36,y,title+' — '+s,10,'R',ink,520,13.3)+3
y=section(y+7,'Education')
for title,school,date,grade in p['education']:y=text(36,y,'  |  '.join([title,school,date,grade]),9.8)
y=section(y+10,'Certifications and professional learning')
for group in [p['credentials'][:5],p['credentials'][5:9],p['credentials'][9:]]:
 y=text(36,y,group[0][1]+'  |  '+', '.join(a[0]+' ('+a[2][-4:]+')' for a in group),9.6,'R',ink,520,12.5)+2
print('ATS end',y);c.save()
