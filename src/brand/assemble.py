"""Embed the same lettering, animated mark, and original wool art into the library."""
from pathlib import Path
from urllib.parse import quote
import json,base64
def read(path):return (Path('brand')/path).read_text()
def build():
 signs={s:read(s+'.svg') for s in ['live','mark','laugh','small','reverse','volume','word']}
 script=read('plush.js').replace('/*INKATLAS*/',read('ink-art.json'))+'\n'+read('identity.js').replace('/*INKSIGNS*/',json.dumps(signs,ensure_ascii=False))
 css=read('identity.css')
 tab=signs['small'].replace('<g class="inkHead">','<style>@media(prefers-color-scheme:dark){.inkHead>path{fill:#FF6E45}.leaf{fill:#FFE1AE}}</style><g class="inkHead">')
 fav='<link rel="icon" type="image/svg+xml" sizes="any" href="data:image/svg+xml,'+quote(tab,safe='')+'">'
 icon=base64.b64encode(Path('brand/tab.png').read_bytes()).decode('ascii')
 fav='<link rel="icon" type="image/png" sizes="32x32" href="data:image/png;base64,'+icon+'">'+fav
 return css,script,fav
