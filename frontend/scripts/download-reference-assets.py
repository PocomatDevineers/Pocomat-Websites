from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import urlopen
from urllib.parse import urlparse
import json, shutil

root=Path(__file__).resolve().parents[1]
manifest=json.loads((root/'reference-captures/assets.json').read_text())
known={'webdevineers-BKomKG6S.jpg':'logo.jpg','logo-PgIPW1g9.jpg':'academy-logo.jpg','abroadLogo-DDbvEMwH.jpg':'abroad-logo.jpg','pocomatgroup-Dfin0LwL.jpg':'group.jpg','pocomatroom-DbXQ_sNJ.jpg':'room.jpg'}
def fetch(entry):
    target=root/'website/public'/entry['local'].lstrip('/')
    target.parent.mkdir(parents=True,exist_ok=True)
    filename=urlparse(entry['url']).path.rsplit('/',1)[-1]
    try:
        if (root/'reference-captures/source-assets'/filename).exists():
            shutil.copy2(root/'reference-captures/source-assets'/filename,target)
        elif filename in known:
            shutil.copy2(root/'website/public/assets'/known[filename],target)
        elif not target.exists():
            if urlparse(entry['url']).netloc=='pocomat.com': raise ValueError('Original asset must be supplied from a browser download')
            with urlopen(entry['url'],timeout=25) as response:
                data=response.read()
            if not data: raise ValueError('Empty image')
            target.write_bytes(data)
        return {**entry,'bytes':target.stat().st_size,'status':'saved'}
    except Exception as error:
        return {**entry,'status':'failed','error':str(error)}
if __name__=='__main__':
    result=list(ThreadPoolExecutor(max_workers=8).map(fetch,manifest))
    status_file=root/'reference-captures/asset-status.json'
    previous=json.loads(status_file.read_text()) if status_file.exists() else []
    urls={x['url'] for x in result}
    result.extend(x for x in previous if x['url'] not in urls and x['status']=='failed')
    (root/'reference-captures/asset-status.json').write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps({'saved':sum(x['status']=='saved' for x in result),'failed':[{'url':x['url'],'error':x['error']} for x in result if x['status']=='failed']},indent=2))
