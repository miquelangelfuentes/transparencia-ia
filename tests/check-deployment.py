import hashlib, json, pathlib, urllib.request, sys
url='https://miquelangelfuentes.github.io/transparencia-ia-presentacions/'
root=pathlib.Path('accessibility-evidence')
root.mkdir(exist_ok=True)
result=[]
for name in ['index.html','mmmlabel.html','transparencia-projecte.html']:
    local=pathlib.Path(name).read_bytes()
    try:
        with urllib.request.urlopen(url+name,timeout=20) as r: online=r.read()
        result.append({'file':name,'same':online==local,'localSHA256':hashlib.sha256(local).hexdigest(),'publicSHA256':hashlib.sha256(online).hexdigest()})
    except Exception as e: result.append({'file':name,'same':False,'error':str(e)})
(root/'deployment.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))
if not all(r['same'] for r in result): sys.exit(1)
