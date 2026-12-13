"""Local integration checks for the release and single-file build."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import unquote,urlparse
import os,json
os.chdir(Path(__file__).resolve().parents[1])
base='https://portfolio.test/portfolioo/'
def serve(route):
 path=Path('dist')/unquote(urlparse(route.request.url).path).lstrip('/')
 if path.is_dir():path=path/'index.html'
 if not path.resolve().is_relative_to(Path('dist/portfolioo').resolve()):return route.abort()
 route.fulfill(path=path)
dest=Path('dist/qa')
dest.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel=os.getenv('BROWSER','chrome'),args=['--disable-crashpad-for-testing','--disable-gpu'])
 page=b.new_page(reduced_motion='reduce')
 page.route(base+'**',serve)
 page.set_default_timeout(4500)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 loc=page.locator
 def click(s):page.get_by_text(s,exact=True).first.click()
 def btn(s):page.get_by_role('button',name=s,exact=True).first.click()
 def width(w):
  page.set_viewport_size({'width':w,'height':844})
  assert page.evaluate('document.documentElement.scrollWidth')<=w,(w,page.url,page.evaluate('document.documentElement.scrollWidth'))
 def go(s):
  page.goto(base+s);loc('main').wait_for()
 go('')
 loc('canvas').wait_for()
 print('Local browser timing (ms)',page.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"))
 for w in [320,375,390,430,768,1024,1280,1440,1920,2160]:
  width(w)
  if w in [320,390,768,1440]:
   page.screenshot(path=dest/f'home{w}.png')
 print('Widths passed')
 width(390);btn('Menu');click('Work')
 loc('.demo').first.wait_for()
 btn('What should I bring?');page.get_by_text('Please bring',exact=False).wait_for()
 btn('All');assert loc('.feature,.line[href*="/portfolioo/"]').count()>=9
 click('Network');click('Families')
 loc('button.line').click()
 loc('#credentials input').fill('Gemini');assert loc('.badges>div').count()==3
 loc('#credentials input').fill('')
 loc('.badges').scroll_into_view_if_needed()
 page.wait_for_function('Array.from(document.images).every(i=>i.naturalWidth>0)')
 loc('#expertise button').filter(has_text='React').click()
 assert 'IT Support Desk' in loc('#expertise').inner_text()
 assert not loc('footer form').evaluate('el=>el.checkValidity()')
 loc('footer [name=Name]').fill('Portfolio test')
 loc('footer [name=Email]').fill('demo@example.com')
 loc('footer textarea').fill('Testing only')
 assert loc('footer form').evaluate('el=>el.checkValidity()')
 page.evaluate("window.endpoint='https://portfolio.test/api'")
 page.route('https://portfolio.test/api/contact',lambda r:r.fulfill(status=503,json={'accepted':False}))
 loc('footer form button').click()
 page.get_by_text('Delivery could not be confirmed.',exact=False).wait_for()
 assert loc('footer textarea').input_value()=='Testing only'
 page.route('https://portfolio.test/api/contact',lambda r:r.fulfill(json={'accepted':True}))
 loc('footer form button').click()
 page.get_by_text('The mail server accepted your message.',exact=False).wait_for()
 assert loc('footer textarea').input_value()==''
 errors.remove('https://portfolio.test/api/contact')
 width(1280)
 btn('Switch theme')
 page.evaluate('scrollTo(0,0)')
 page.screenshot(path=dest/'light.png')
 btn('Switch theme')
 page.keyboard.press('Control+k');loc('dialog input').fill('selenium');page.keyboard.press('Enter')
 loc('.results').wait_for()
 btn('Run simulation');page.get_by_text('Simulation complete',exact=False).wait_for(timeout=6000)
 print('Search, credentials, simulation passed')
 for name in ['support','analytics','whatsapp','school','stock','results','goals','courses','portal']:
  go(name+'/');loc('.demo').wait_for();width(320);width(1280)
  if name=='support':
   loc('.demo input').fill('Test issue');click('Create ticket')
   for j,s in enumerate(['Alex','High','Closed']):loc('.record').first.locator('select').nth(j).select_option(s)
   assert '1 Closed' in loc('.demo').inner_text()
   page.screenshot(path=dest/'case.png')
  if name=='analytics':
   loc('.demo select').first.select_option('1');loc('.demo select').last.select_option('1')
   loc('.bars button').first.click();assert '3 incidents' in loc('.demo').inner_text()
  if name=='school':
   loc('.demo input').first.fill('Kai');loc('.demo input[type=checkbox]').uncheck();click('View report')
   assert 'Kai · Maths' in loc('.demo').inner_text()
  if name=='stock':
   loc('[name=name]').fill('Screens');click('Add product');click('Issue one');click('Restock')
   assert 'Screens · 1' in loc('.demo').inner_text()
  if name in ['goals','courses']:click('Next step')
  if name=='portal':loc('.portal button').filter(has_text='Attendance').click()
  btn('Reset demo')
 print('All nine case studies passed')
 go('resume/');width(320);width(1280)
 page.pdf(path=dest/'Print.pdf',format='A4',margin={'top':'15mm','bottom':'15mm','left':'15mm','right':'15mm'})
 for name in ['ATS','Executive']:
  link=page.get_by_text(name+' CV',exact=True)
  target='Martin-Munyua-'+name+'.pdf'
  assert link.get_attribute('download')==target and link.get_attribute('href')=='/portfolioo/'+target
  assert (Path('dist/portfolioo')/target).read_bytes()==(Path('site-assets')/target).read_bytes()
 go('404.html');assert '404' in loc('h1').inner_text()
 page.goto(Path('dist/preview/Martin-Munyua.html').resolve().as_uri())
 btn('Ask Martin');click('What AI projects has he built?');loc('dialog .transcript a').click()
 loc('.case .whatsapp').wait_for()
 loc('.case .link').first.click();btn('Download CV');loc('dialog .link').click()
 loc('.resume').wait_for()
 for name in ['ATS','Executive']:
  with page.expect_download() as file:click(name+' CV')
  assert Path(file.value.path()).read_bytes()==Path('site-assets/Martin-Munyua-'+name+'.pdf').read_bytes()
 assert not errors,errors
 print('Offline navigation, CV downloads, 404 passed')
 b.close()


