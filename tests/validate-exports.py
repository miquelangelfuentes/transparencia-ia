"""Verify downloaded PNG/PPTX files. Standard library only."""
import json, pathlib, struct, sys, zipfile, xml.etree.ElementTree as ET
root=pathlib.Path(sys.argv[1])
ns={'p':'http://schemas.openxmlformats.org/presentationml/2006/main','a':'http://schemas.openxmlformats.org/drawingml/2006/main'}
def lum(c):
    vals=[int(c[i:i+2],16)/255 for i in (0,2,4)]
    return sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for w,v in zip((.2126,.7152,.0722),vals))
def contrast(a,b):
    x,y=sorted((lum(a),lum(b)))
    return (y+.05)/(x+.05)
data=json.loads((root/'extended-report.json').read_text())
out=[]
for case in data['exports']:
    try:
        png=(root/case['png']).read_bytes()
        assert png[:8]==b'\x89PNG\r\n\x1a\n'
        assert struct.unpack('>II',png[16:24])==(case['width'],case['height'])
        z=zipfile.ZipFile(root/case['pptx'])
        assert z.testzip() is None
        for f in z.namelist():
            if f.endswith(('.xml','.rels')): ET.fromstring(z.read(f))
        slides=[f for f in z.namelist() if f.startswith('ppt/slides/slide') and f.endswith('.xml')]
        assert slides
        alt=[]; texts=[]; ratios=[]; titles=[]
        bg={'light':'edf2f5','dark':'001824','black':'000000','white':'ffffff'}[case['theme']]
        for f in slides:
            tree=ET.fromstring(z.read(f))
            if case['theme']=='white':
                fill=tree.find('./p:cSld/p:bg/p:bgPr/a:solidFill/a:srgbClr',ns)
                assert (fill is None if case['transparent'] else fill is not None and fill.get('val')=='FFFFFF'), 'Incorrect white slide background'
            shapes=tree.findall('./p:cSld/p:spTree/p:sp',ns)
            title_shapes=[sp for sp in shapes if any(ph.get('type')=='title' for ph in sp.findall('./p:nvSpPr/p:nvPr/p:ph',ns))]
            assert len(title_shapes)==1 and shapes[0] is title_shapes[0], 'Missing title placeholder or reading order'
            title=' '.join(t.text or '' for t in title_shapes[0].findall('.//a:t',ns)).strip()
            assert title
            titles.append(title)
            for pic in tree.findall('.//p:pic/p:nvPicPr/p:cNvPr',ns):
                assert pic.get('descr','').strip()
                assert pic.get('title','').strip()
                alt.append(pic.get('descr'))
            for run in tree.findall('.//a:r',ns):
                text=run.findtext('a:t','',ns)
                texts.append(text)
                clr=run.find('a:rPr/a:solidFill/a:srgbClr',ns)
                if clr is not None and text.strip():
                    color=clr.get('val')
                    if len(color)==6:
                        alpha=clr.find('a:alpha',ns)
                        if alpha is not None:
                            a=int(alpha.get('val'))/100000
                            color=''.join(f'{round(int(color[i:i+2],16)*a+int(bg[i:i+2],16)*(1-a)):02x}' for i in (0,2,4))
                        ratios.append({'text':text,'ratio':round(contrast(color,bg),2)})
        assert alt and any('Prova VCER' in t for t in texts)
        assert any('Nota de prova' in t for t in texts)
        assert 'menys mediació de la IA' in texts and 'més mediació de la IA' in texts, 'Missing mediation axis labels'
        assert all(x['ratio']>=4.5 for x in ratios), 'Text contrast below 4.5:1 on intended background'
        out.append({'file':case['pptx'],'status':'pass','slides':len(slides),'altText':alt,'titles':titles,'textRuns':len(texts),'contrastAgainstIntendedBackground':ratios,'below4_5':[x for x in ratios if x['ratio']<4.5]})
    except Exception as e:
        out.append({'file':case['pptx'],'status':'fail','error':repr(e)})
(root/'export-validation.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
print(json.dumps(out,ensure_ascii=False,indent=2))
if len(out)!=8 or any(x['status']=='fail' for x in out): sys.exit(1)
