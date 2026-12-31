# Comprobación de la voz en español + tiempos por palabra
import json, os, sys, re, unicodedata
from faster_whisper import WhisperModel
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
n=lambda s: re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
m=WhisperModel('small',device='cpu',compute_type='int8'); out={}; bad=0
for L in json.load(open(H+'/lines.json',encoding='utf-8')):
    s,_=m.transcribe(f"{H}/voice/{L['id']}.wav",language='es',word_timestamps=True); w=[x for y in s for x in y.words]
    got=''.join(x.word for x in w); out[L['id']]=[[x.word.strip(),round(x.start,2),round(x.end,2)] for x in w]
    ok=n(got).replace('eliezer','eliecer')==n(L['text']); bad+=not ok; print('OK  ' if ok else 'DIFF',L['id'],got)
json.dump(out,open(H+'/voice/words_es.json','w',encoding='utf-8'),ensure_ascii=False,indent=0); sys.exit(bad>0)
