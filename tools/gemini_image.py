import base64, json, sys, urllib.request, io
from PIL import Image
S='/tmp/claude-0/s/870219760820/scratchpad'
def b64(p, maxw=1024):
    im=Image.open(p).convert('RGB'); im.thumbnail((maxw,maxw)); b=io.BytesIO(); im.save(b,'JPEG',quality=92); return base64.b64encode(b.getvalue()).decode()
model, prompt, out = sys.argv[1], sys.argv[2], sys.argv[3]
refs = sys.argv[4:]
parts=[{"inline_data":{"mime_type":"image/jpeg","data":b64(r)}} for r in refs]+[{"text":prompt}]
body={"contents":[{"parts":parts}],"generationConfig":{"responseModalities":["IMAGE","TEXT"],"imageConfig":{"aspectRatio":"1:1"}}}
req=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","x-goog-api-key":"placeholder"})
try: d=json.load(urllib.request.urlopen(req,timeout=300))
except urllib.error.HTTPError as e: print(e.code, e.read().decode()[:800]); sys.exit(1)
n=0
for c in d.get('candidates',[]):
    for p in c.get('content',{}).get('parts',[]):
        if 'inlineData' in p:
            open(out,'wb').write(base64.b64decode(p['inlineData']['data'])); n+=1
        elif 'text' in p: print('TEXT:',p['text'][:300])
print('saved',n, d.get('promptFeedback',''))
