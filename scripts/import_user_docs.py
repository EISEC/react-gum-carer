from docx import Document
from docx.oxml.ns import qn
from pathlib import Path
import json, re, subprocess, tempfile, shutil, os
from PIL import Image, ImageOps, ImageEnhance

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
image_dir=ROOT/'public'/'imported-images'
if image_dir.exists(): shutil.rmtree(image_dir)
image_dir.mkdir(parents=True,exist_ok=True)
image_counter=0

def paragraph_images(p, doc, source_name):
    global image_counter
    found=[]
    for blip in p._p.xpath('.//a:blip'):
        rid=blip.get(qn('r:embed'))
        if not rid or rid not in doc.part.rels: continue
        part=doc.part.rels[rid].target_part
        image_counter+=1
        ext=Path(str(part.partname)).suffix.lower() or '.png'
        safe=re.sub(r'[^a-zA-Z0-9]+','-',Path(source_name).stem).strip('-').lower() or 'document'
        name=f'{safe}-{image_counter:03d}{ext}'
        target=image_dir/name
        target.write_bytes(part.blob)
        ocr=''
        try:
            with Image.open(target) as im:
                im=ImageOps.exif_transpose(im).convert('L')
                if im.width<1800: im=im.resize((im.width*2,im.height*2))
                im=ImageEnhance.Contrast(im).enhance(1.8)
                with tempfile.NamedTemporaryFile(suffix='.png') as tmp:
                    im.save(tmp.name)
                    proc=subprocess.run(['tesseract',tmp.name,'stdout','-l',os.environ.get('OCR_LANG','eng'),'--psm','6'],capture_output=True,text=True,timeout=30)
                    ocr='\n'.join(x.rstrip() for x in proc.stdout.splitlines() if x.strip())
        except Exception as e:
            ocr=f'[OCR error: {e}]'
        found.append({'path':'/imported-images/'+name,'ocr':ocr,'source':source_name})
    return found

for path,source in FILES:
    doc=Document(path)
    current=None
    for p in doc.paragraphs:
        text=' '.join(p.text.strip().split())
        images=paragraph_images(p,doc,path.name)
        if text and text.lower()!='вопросы' and is_heading(p):
            if current and (current['answer'] or current['images']): items.append(current)
            current={'id':'user-'+str(len(items)+1),'topic':category(text,source),'question':text.rstrip(':'),'answer':[],'images':[],'source':path.name}
        elif current and text and text.lower()!='вопросы':
            current['answer'].append(text)
        if current and images: current['images'].extend(images)
    if current and (current['answer'] or current['images']): items.append(current)

for i,item in enumerate(items,1):
    item['id']=f'user-{i}'
    # preserve useful detail but remove repeated empty/heading-like fragments
    answer=[]
    for line in item['answer']:
        if not answer or line!=answer[-1]: answer.append(line)
    item['answer']=answer

out=ROOT/'src'/'userMaterials.generated.ts'
payload=json.dumps(items,ensure_ascii=False,indent=2)
out.write_text('export type UserMaterialImage={path:string;ocr:string;source:string};\nexport type UserMaterial={id:string;topic:string;question:string;answer:string[];images:UserMaterialImage[];source:string};\nexport const userMaterials:UserMaterial[]='+payload+';\n',encoding='utf-8')
print(json.dumps({'items':len(items),'images':image_counter,'ocr_chars':sum(len(im['ocr']) for x in items for im in x['images']),'topics':{t:sum(x['topic']==t for x in items) for t in ['js','ts','react','web','css']},'output':str(out)},ensure_ascii=False))
