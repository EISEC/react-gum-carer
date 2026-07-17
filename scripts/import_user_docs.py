from docx import Document
from pathlib import Path
import json, re

ROOT=Path(__file__).resolve().parents[1]
FILES=[
 (ROOT/'materials'/'ВопросыJS+TS+REACT.docx','mixed'),
 (ROOT/'materials'/'ВопросыHTML.docx','web'),
 (ROOT/'materials'/'ВопросыCSS.docx','css'),
]

def is_heading(p):
    text=p.text.strip()
    runs=[r for r in p.runs if r.text.strip()]
    if not text or text.lower()=='вопросы' or not runs: return False
    bold=sum(len(r.text) for r in runs if r.bold)
    total=sum(len(r.text) for r in runs)
    return bold/total>.75 and len(text)<220

def category(title, source):
    if source!='mixed': return source
    s=title.lower()
    ts=['дженер','typescript','type ', 'interface','extends в','utility','enum','unknown','never']
    react=['react','hook','useeffect','usecontext','usecallback','usestate','jsx','redux','mobx','virtual','key','batching','lazy']
    web=['dom','url','render tree','browser object','async / defer','token','всплытие','погружение']
    if any(x in s for x in ts): return 'ts'
    if any(x in s for x in react): return 'react'
    if any(x in s for x in web): return 'web'
    return 'js'

items=[]
for path,source in FILES:
    doc=Document(path)
    current=None
    for p in doc.paragraphs:
        text=' '.join(p.text.strip().split())
        if not text or text.lower()=='вопросы': continue
        if is_heading(p):
            if current and current['answer']: items.append(current)
            current={'id':'user-'+str(len(items)+1),'topic':category(text,source),'question':text.rstrip(':'),'answer':[],'source':path.name}
        elif current:
            current['answer'].append(text)
    if current and current['answer']: items.append(current)

for i,item in enumerate(items,1):
    item['id']=f'user-{i}'
    # preserve useful detail but remove repeated empty/heading-like fragments
    answer=[]
    for line in item['answer']:
        if not answer or line!=answer[-1]: answer.append(line)
    item['answer']=answer

out=ROOT/'src'/'userMaterials.generated.ts'
payload=json.dumps(items,ensure_ascii=False,indent=2)
out.write_text('export type UserMaterial={id:string;topic:string;question:string;answer:string[];source:string};\nexport const userMaterials:UserMaterial[]='+payload+';\n',encoding='utf-8')
print(json.dumps({'items':len(items),'topics':{t:sum(x['topic']==t for x in items) for t in ['js','ts','react','web','css']},'output':str(out)},ensure_ascii=False))
