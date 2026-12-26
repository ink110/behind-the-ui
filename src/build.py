import json,base64,zipfile
from pathlib import Path
from html import escape as e
import os
os.chdir(Path(__file__).resolve().parent)
site=Path('../docs')
dist=Path('../dist')
dist.mkdir(exist_ok=True)
def read(f):return Path(f).read_text()
def data(obj):return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
lessons=[]
for line in read('courses.txt').splitlines():
 if not line.strip():continue
 row=line[1:].strip().split('|')
 if line.startswith('@'):
  id_,title,question,intro,parts=row
  l=dict(id=id_,topic=title,q=question,intro=intro,models=[a.split(' ',1) for a in parts.split(',')],terms=[],states=[])
  lessons.append(l)
 elif line.startswith('+'):
  assert len(row)==6,row
  l['terms'].append(row)
 elif line.startswith('>'):
  assert len(row)==8,row
  l['states'].append(row)
 else:raise ValueError(line)
lessons.sort(key=lambda l:l['id'])
for line in read('deeper.txt').splitlines():
 if line.startswith('@'):
  identifier,label=line[1:].split('|'); current=next(c for c in lessons if c['id']==identifier)
  state=next(s for s in current['states'] if s[0]==label)
 elif line.startswith('+'):
  term=line[1:].split('|');assert len(term)==6
  current['terms'].append(term);state[2]+=','+term[0]
terms=[]
for l in lessons:
 names=[t[0] for t in l['terms']]
 assert all(t in names for f,t in l['models'])
 assert all(t in names for s in l['states'] for t in s[2].split(','))
 assert all(any(t in s[2].split(',') for s in l['states']) for t in names)
 terms+=names
assert len(lessons)==20 and len(terms)==len(set(terms))==120
media={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((site/'media').glob('*.webp')) if not p.stem.startswith(('art','pine'))}
assert all(f in media for l in lessons for f,t in l['models'])
journeys={}
for line in read('routes.txt').splitlines():
 if not line.strip():continue
 if line.startswith('@'):
  id_,short,title,intro,brand=line[1:].split('|')
  assert id_ not in journeys
  journeys[id_]=dict(name=short,title=title,intro=intro,app=brand,steps=[])
 else:
  row=line.split('|')
  assert len(row)==11 and all(row),row
  assert all(view+row[0] in media for view in ('neo','front','top')),row
  journeys[id_]['steps'].append(row)
trials={}
rows=iter(read('collab.txt').splitlines())
for line in rows:
 if not line:continue
 if line.startswith('@'):
  id_,short,title,intro,brand,actors=line[1:].split('|')
  assert id_ not in journeys
  journeys[id_]=dict(name=short,title=title,intro=intro,app=brand,steps=[])
  trials[id_]=dict(actors=actors.split(','),steps=[])
 else:
  row=line.split('|')
  trial=next(rows).split('|')
  hints=next(rows).split('|')
  assert len(row)==11 and len(trial)==9 and len(hints)==len(row[7].split(',')),line
  assert all(view+row[0] in media for view in ('neo','front','top')),row
  for n in (0,2,5,6):
   assert trial[n].count('/')==2,trial
   trial[n]=trial[n].replace('/','|')
  trials[id_]['steps'].append(trial)
  journeys[id_]['steps'].append(row+[hints])
assert len(trials)==4
shelf={'books':{},'game':read('workshop.html')}
for name,rows in json.loads(read('handbook.json')).items():
 parts=[]
 for title,lesson,problem,test,bound in rows:
  assert lesson in journeys
  text=problem+'\n'+test+'\n'+bound
  body='<p>'+e(problem)+'</p><h3>怎么验</h3><p>'+e(test)+'</p><blockquote>'+e(bound)+'</blockquote>'
  parts.append([title,body,text,lesson])
 shelf['books'][name]={'name':{'guide':'AI 协作手册','cases':'AI 验收实战'}[name],'parts':parts}
assert set(journeys)==set(c['id'] for c in lessons) and all(len(j['steps'])==6 for j in journeys.values())
assert set(terms)==(used:={t for j in journeys.values() for row in j['steps'] for t in row[7].split(',')}),set(terms)^used
for line in read('meaning.txt').splitlines():
 if line.startswith('@'):group=journeys[line[1:]]['steps'];continue
 name,*meanings=line.split('|')
 step=next(row for row in group if row[1]==name)
 assert len(step)==11 and len(meanings)==len(step[7].split(',')) and all(meanings),step
 step.append(meanings)
print(sum(len(row[11]) for j in journeys.values() for row in j['steps']),'contextual explanations')
print(len(journeys),'maps',sum(len(v['steps']) for v in journeys.values()),'stops',len(used),'linked terms')
outcomes=json.loads(read('outcomes.json'))
assert set(outcomes)==set(journeys) and all(a[1] in terms for a in outcomes.values())
from brand.assemble import build as make_ink
inkcss,inkjs,fav=make_ink()
html=read('shell.html').replace('<title>',fav+'<title>').replace('/*STYLE*/',read('look.css')+'\n'+read('map.css')+'\n'+read('press.css')+'\n'+read('edition.css')+'\n'+read('street.css')+'\n'+read('pine.css')+'\n'+read('post.css')+'\n'+read('collab.css')+'\n'+inkcss).replace('/*APP*/',inkjs+'\n'+'\n'.join(read(f+'.js') for f in ['icons','scenes','collection','review','experiments','journey','counter','edition','street','pine','post','collab','events'])).replace('/*TRIALS*/',data(trials)).replace('/*SHELF*/',data(shelf)).replace('/*OUTCOMES*/',data(outcomes)).replace('/*COURSE*/',data(lessons)).replace('/*MAPS*/',data(journeys))
(site/'index.html').write_text(html.replace('/*MEDIA*/',data({name:'media/'+name+'.webp' for name in media})))
(dist/'behind-the-ui.html').write_text(html.replace('/*MEDIA*/',data(media)))
print(len(lessons),'lessons',len(terms),'terms',sum(len(l['states']) for l in lessons),'situations')
# Offline edition for e-readers
xml='<?xml version="1.0" encoding="UTF-8"?>'
def doc(name,body):return xml+'<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="zh-CN" xml:lang="zh-CN"><head><title>'+e(name)+'</title><style>p{line-height:1.8}h2{margin-top:2em}h3{margin-top:1.7em}blockquote{margin-left:1em}</style></head><body>'+body+'</body></html>'
with zipfile.ZipFile(dist/'behind-the-ui.epub','w',zipfile.ZIP_DEFLATED) as z:
 z.writestr('mimetype','application/epub+zip',compress_type=zipfile.ZIP_STORED)
 z.writestr('META-INF/container.xml',xml+'<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="book.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
 manifest=spine=toc=''
 for l in lessons:
  n='c'+l['id']; title=l['id']+' · '+l['topic']
  toc+=f'<li><a href="{n}.xhtml">{title}</a></li>';manifest+=f'<item id="{n}" href="{n}.xhtml" media-type="application/xhtml+xml"/>';spine+=f'<itemref idref="{n}"/>'
  body='<h1>'+title+'</h1><h2>'+e(l['q'].replace('/',''))+'</h2><p>'+e(l['intro'])+'</p>'
  j=journeys[l['id']]
  body+='<h2>'+e(j['title'])+'</h2><p>'+e(j['intro'])+'</p>'
  for i,(_,name,time,q,screen,detail,hand,keys,err,cause,recovery,meanings) in enumerate(j['steps']):
   body+=f'<h3>{i+1} · {name}　{time}</h3><p><b>{q}</b></p><p>{screen}</p><p>{detail}</p><p>本步产出　{hand}</p><p>术语　{keys.replace(",", "、")}</p><p><b>{err}</b>　{cause}</p><p>{recovery}</p>'
   if l['id'] in trials:
    case=trials[l['id']]['steps'][i]
    body+='<p>试一试　'+e(case[1])+'</p><blockquote>'+e(case[3]+' → '+case[7])+'</blockquote><blockquote>'+e(case[4]+' → '+case[8])+'</blockquote>'
   for word,more in zip(keys.split(','),meanings):
    body+=f'<p><strong>{e(word)}</strong>　{e(more)}</p>'
  keypoint,concept,check=outcomes[l['id']][:3]
  body+='<h2>这项功能怎么验收</h2><p><strong>'+e(keypoint)+'</strong></p><p>'+e(concept)+'</p><blockquote>'+e(check)+'</blockquote>'
  body+='<h2>更多场景</h2>'
  for lab,i,tn,fact,decision,why,alt,cost in l['states']:
   body+=f'<h3>{lab}</h3><p>{fact}</p><p><b>{decision}</b></p><p>{why}</p><p>如果{alt}呢？{cost}</p>'
  body+='<h2>术语与用途</h2>'
  for t,en,d,pit,edge,ask in l['terms']:
   body+=f'<h3>{t} · {en}</h3><p>{d}</p><p><b>用途　</b>{pit}</p><p><b>边界　</b>{edge}</p><blockquote>{ask}</blockquote>'
  z.writestr(n+'.xhtml',doc(title,body))
 z.writestr('index.xhtml',doc('目录','<h1>界面背后</h1><p>设计师的技术判断手册</p><nav epub:type="toc"><h2>目录</h2><ol>'+toc+'</ol></nav>'))
 z.writestr('book.opf',xml+'<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>界面背后 · 设计师的技术判断手册</dc:title><dc:language>zh-CN</dc:language><dc:identifier id="uid">urn:uuid:284a9c0d-063c-41c3-984e-08c91b7d9553</dc:identifier><meta property="dcterms:modified">2026-12-26T08:00:00Z</meta></metadata><manifest><item id="toc" href="index.xhtml" properties="nav" media-type="application/xhtml+xml"/>'+manifest+'</manifest><spine><itemref idref="toc"/>'+spine+'</spine></package>')
