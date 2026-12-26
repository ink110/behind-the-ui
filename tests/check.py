"""Offline checks for the reader, single-page app, site media and README."""
import json
import re
import zipfile
from pathlib import Path
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[1]
web = (root / 'docs/index.html').read_text()
local = (root / 'dist/behind-the-ui.html').read_text()
for page in (web, local):
    assert not re.search(r'/Users/|file:///|obsidian://|BEGIN [A-Z ]*PRIVATE KEY', page, re.I)
    assert not re.search(r'/\*[A-Z]{3,}\*/', page), 'Check build placeholders'
    parts = page.split('<script>const L=', 1)[1]
    courses, end = json.JSONDecoder().raw_decode(parts)
    assert len(courses) == 20
    assert len({term[0] for c in courses for term in c['terms']}) == 120
    assert parts[end:end+3] == ',M='
    media, _ = json.JSONDecoder().raw_decode(parts[end+3:])
    for name, value in media.items():
        if page is web:
            assert value == 'media/' + name + '.webp'
            image = (root / 'docs' / value).read_bytes()
            assert image[:4] == b'RIFF' and image[8:12] == b'WEBP'
        else:
            assert value.startswith('data:image/webp;base64,')
    assert 'behind-ui-decisions-v3' in page
    assert 'behind-ui-shift-v1' in page

with zipfile.ZipFile(root / 'dist/behind-the-ui.epub') as book:
    assert book.testzip() is None
    assert book.namelist()[0] == 'mimetype'
    assert book.read('mimetype') == b'application/epub+zip'
    for file in book.namelist()[1:]:
        ElementTree.fromstring(book.read(file))
    assert all('c' + c['id'] + '.xhtml' in book.namelist() for c in courses)

readme = (root / 'README.md').read_text()
for path in set(re.findall(r'(?:src(?:set)?="|\]\()((?:docs|showcase)/[^")]+)', readme)):
    assert (root / path).is_file(), path
    if path.endswith('.gif'):
        assert (root / path).read_bytes().startswith(b'GIF89a')
ids = {c['id'] for c in courses}
for lesson in re.findall(r'#(?:read|cards)/([\w-]+)', readme):
    assert lesson in ids, lesson
print('Verified 20 lessons, 120 terms, online and offline media, EPUB chapters and README assets.')
