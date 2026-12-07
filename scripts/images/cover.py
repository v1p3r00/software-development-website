#!/usr/bin/env python3
"""
Give an article its photo, in the house style, with the credit in all three languages.

  # 1. find a freely licensed photo on Wikimedia Commons
  python3 scripts/images/cover.py search "data center servers"

  # 2a. use one of the results (its File: title)
  python3 scripts/images/cover.py wikimedia <slug> "File:Example.jpg" \
      --alt-en "…" --alt-hu "…" --alt-sk "…" [--focus 0.5,0.4]

  # 2b. or generate one (OpenAI image API; the key is sent by the environment, or OPENAI_API_KEY)
  python3 scripts/images/cover.py generate <slug> "what the picture shows" --alt-en … --alt-hu … --alt-sk …

  # 2c. or any local file you have the rights to
  python3 scripts/images/cover.py local <slug> photo.jpg --credit "Photo: Name" --alt-en … --alt-hu … --alt-sk …

Each writes public/articles/<slug>/cover.webp and cover-640.webp (and photo-share.jpg for
long-form articles, not news briefs)
(scripts/images/house_style.py) and sets cover, coverAlt, coverCredit and coverSource in
src/content/articles/<slug>/{en,hu,sk}.md.

Credit lines (shown under the photo on the article page):
  Wikimedia  en "Photo: <author> / Wikimedia Commons, <licence>"   hu "Fotó: …"   sk "Foto: …"
  generated  en "Illustration: AI-generated image"   hu "Illusztráció: AI-generált kép"   sk "Ilustrácia: obrázok vytvorený AI"
Generated pictures are always labelled as such: they never stand in for a photo of a real event.

Shared pictures (news briefs): a topic picture can be stored once in the picture library
and used by many briefs, so the repository does not grow with every brief.

  # store a picture in the library (same sources as above, with --library <id> instead of a slug)
  python3 scripts/images/cover.py wikimedia --library gpu-board "File:…" --alt-en … --alt-hu … --alt-sk …
  # point an article at it
  python3 scripts/images/cover.py use <slug> gpu-board

Library pictures live in public/images/library/<id>/ and are listed with their credit and
alt texts in scripts/images/library.json.

Wikimedia asks automated clients to identify themselves and to go slowly: requests carry
the User-Agent below, wait a second between calls, and on a "too many requests" answer
wait as long as Wikimedia asks (Retry-After) before trying again.
"""
import argparse
import base64
import html
import json
import os
import re
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(__file__))
import house_style

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ARTICLES = os.path.join(ROOT, 'src', 'content', 'articles')
LIBRARY_DIR = os.path.join(ROOT, 'public', 'images', 'library')
LIBRARY_JSON = os.path.join(os.path.dirname(__file__), 'library.json')
UA = 'softwaredevelopment.hu-cover-picker/1.0 (https://softwaredevelopment.hu)'
COMMONS = 'https://commons.wikimedia.org/w/api.php'
# licences that allow use on a commercial site with a credit line
OK_LICENCES = re.compile(r'^(cc0|public domain|pd|cc by(-sa)? ?[1-4]\.0|cc by(-sa)? ?[1-4]\.0 .*)$', re.I)

LABEL = {
    'photo': {'en': 'Photo', 'hu': 'Fotó', 'sk': 'Foto'},
    'ai': {'en': 'Illustration: AI-generated image', 'hu': 'Illusztráció: AI-generált kép', 'sk': 'Ilustrácia: obrázok vytvorený AI'},
}

# the look every generated picture is asked for, so it sits with the photos
HOUSE_PROMPT = (
    'Documentary editorial photograph for a news website. {subject}. '
    'Natural light, realistic textures, 35mm lens, shallow depth of field, calm composition with space around the subject, '
    'muted colours with cool blue shadows. No text, no letters, no logos, no watermarks, no recognisable real people.'
)


def get(url, data=None, headers=None, timeout=60, tries=4):
    req = urllib.request.Request(url, data=data, headers={'User-Agent': UA, **(headers or {})})
    for attempt in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or attempt == tries - 1:
                raise
            # wait as long as the server asks, at least 5 s, longer each time
            wait = min(300, max(5, int(e.headers.get('Retry-After') or 0), 10 * 2 ** attempt))
            print(f'  {e.code} from {urllib.parse.urlsplit(url).hostname}, waiting {wait} s', file=sys.stderr)
            time.sleep(wait)


def commons(params):
    time.sleep(1.0)  # be gentle
    q = urllib.parse.urlencode({'format': 'json', 'formatversion': '2', **params})
    return json.loads(get(f'{COMMONS}?{q}'))


def strip_html(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()


def info_for(titles):
    data = commons({
        'action': 'query', 'titles': '|'.join(titles), 'prop': 'imageinfo',
        'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': '2400',
    })
    out = []
    for p in data.get('query', {}).get('pages', []):
        ii = (p.get('imageinfo') or [{}])[0]
        meta = ii.get('extmetadata', {})
        lic = strip_html(meta.get('LicenseShortName', {}).get('value', ''))
        out.append({
            'title': p.get('title'),
            'width': ii.get('width'), 'height': ii.get('height'), 'mime': ii.get('mime'),
            'url': ii.get('thumburl') or ii.get('url'),
            'page': ii.get('descriptionurl'),
            'author': strip_html(meta.get('Artist', {}).get('value', ''))[:80] or 'unknown',
            'licence': lic,
            'ok': bool(OK_LICENCES.match(lic)) and ii.get('mime') in ('image/jpeg', 'image/png', 'image/webp'),
        })
    return out


def cmd_search(a):
    data = commons({
        'action': 'query', 'list': 'search', 'srsearch': f'{a.query} filetype:bitmap', 'srnamespace': '6', 'srlimit': str(a.limit),
    })
    titles = [r['title'] for r in data.get('query', {}).get('search', [])]
    if not titles:
        print('no results')
        return
    for r in info_for(titles):
        if a.all or (r['ok'] and (r['width'] or 0) >= 1400 and (r['width'] or 0) >= (r['height'] or 1)):
            print(json.dumps(r, ensure_ascii=False))


def set_frontmatter(slug, fields_by_lang):
    for lang, fields in fields_by_lang.items():
        path = os.path.join(ARTICLES, slug, f'{lang}.md')
        if not os.path.exists(path):
            continue
        text = open(path, encoding='utf8').read()
        end = text.index('\n---', 4)
        head, body = text[:end], text[end:]
        lines = [l for l in head.split('\n') if not re.match(r'^(cover|coverAlt|coverCredit|coverSource):', l)]
        # after the description line
        at = next((i for i, l in enumerate(lines) if l.startswith('description:')), len(lines) - 1) + 1
        new = [f'{k}: {json.dumps(v, ensure_ascii=False)}' for k, v in fields.items() if v]
        lines[at:at] = new
        open(path, 'w', encoding='utf8').write('\n'.join(lines) + body)


NEWS_TAGS = {'ai-news', 'it-news', 'news'}


def is_news(slug):
    path = os.path.join(ARTICLES, slug, 'en.md')
    m = re.search(r'^tags:\s*\[(.*)\]', open(path, encoding='utf8').read(), re.M) if os.path.exists(path) else None
    return bool(m) and any(t.strip().strip('"\'').lower() in NEWS_TAGS or t.strip().lower().endswith('-news') for t in m.group(1).split(','))


def load_library():
    return json.load(open(LIBRARY_JSON, encoding='utf8')) if os.path.exists(LIBRARY_JSON) else {}


def save_library(lib):
    with open(LIBRARY_JSON, 'w', encoding='utf8') as f:
        json.dump(dict(sorted(lib.items())), f, ensure_ascii=False, indent=2)
        f.write('\n')


def finish(slug, source_file, credits, source_url, alts, focus, library=None):
    if library:
        # one shared picture: no per-article share picture, recorded in library.json
        out = os.path.join(LIBRARY_DIR, library)
        sys.argv = ['house_style', source_file, library, '--focus', focus, '--force', '--out', out]
        house_style.main()
        lib = load_library()
        lib[library] = {'cover': f'/images/library/{library}/cover.webp', 'alt': alts, 'credit': credits, 'source': source_url}
        save_library(lib)
        print(f'ok library {library}: {credits["en"]}')
        return
    sys.argv = ['house_style', source_file, slug, '--focus', focus, '--force'] + ([] if is_news(slug) else ['--share'])
    house_style.main()
    set_frontmatter(slug, {
        lang: {'cover': f'/articles/{slug}/cover.webp', 'coverAlt': alts.get(lang), 'coverCredit': credits[lang], 'coverSource': source_url}
        for lang in ('en', 'hu', 'sk')
    })
    print(f'ok {slug}: {credits["en"]}')


def cmd_use(a):
    item = load_library().get(a.id)
    if not item:
        sys.exit(f'no picture "{a.id}" in {LIBRARY_JSON}')
    for slug in a.slugs:
        set_frontmatter(slug, {
            lang: {'cover': item['cover'], 'coverAlt': item['alt'].get(lang), 'coverCredit': item['credit'][lang], 'coverSource': item.get('source')}
            for lang in ('en', 'hu', 'sk')
        })
        print(f'ok {slug} -> {a.id}')


def alts_of(a):
    return {'en': a.alt_en, 'hu': a.alt_hu, 'sk': a.alt_sk}


def cmd_wikimedia(a):
    r = info_for([a.title if a.title.startswith('File:') else f'File:{a.title}'])[0]
    if not r['ok'] and not a.allow_licence:
        sys.exit(f'licence "{r["licence"]}" is not on the allowed list (CC0, public domain, CC BY, CC BY-SA)')
    tmp = tempfile.NamedTemporaryFile(suffix='.img', delete=False)
    tmp.write(get(r['url'], timeout=120))
    tmp.close()
    credits = {lang: f'{LABEL["photo"][lang]}: {r["author"]} / Wikimedia Commons, {r["licence"]}' for lang in ('en', 'hu', 'sk')}
    finish(a.slug, tmp.name, credits, r['page'], alts_of(a), a.focus, a.library)


def cmd_generate(a):
    body = json.dumps({'model': a.model, 'prompt': HOUSE_PROMPT.format(subject=a.subject.rstrip('.')), 'size': '1536x1024', 'quality': a.quality, 'n': 1}).encode()
    headers = {'Content-Type': 'application/json'}
    if os.environ.get('OPENAI_API_KEY'):
        headers['Authorization'] = f'Bearer {os.environ["OPENAI_API_KEY"]}'
    res = json.loads(get('https://api.openai.com/v1/images/generations', data=body, headers=headers, timeout=300))
    item = res['data'][0]
    raw = base64.b64decode(item['b64_json']) if item.get('b64_json') else get(item['url'])
    tmp = tempfile.NamedTemporaryFile(suffix='.png', delete=False)
    tmp.write(raw)
    tmp.close()
    finish(a.slug, tmp.name, LABEL['ai'], None, alts_of(a), a.focus, a.library)


def cmd_local(a):
    credits = {lang: a.credit.replace('Photo', LABEL['photo'][lang], 1) for lang in ('en', 'hu', 'sk')}
    finish(a.slug, a.file, credits, a.source, alts_of(a), a.focus, a.library)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    s = sub.add_parser('search')
    s.add_argument('query')
    s.add_argument('--limit', type=int, default=20)
    s.add_argument('--all', action='store_true', help='also list small, portrait or not freely licensed files')
    s.set_defaults(fn=cmd_search)
    for name, fn in (('wikimedia', cmd_wikimedia), ('generate', cmd_generate), ('local', cmd_local)):
        p = sub.add_parser(name)
        where = p.add_mutually_exclusive_group(required=True)
        where.add_argument('slug', nargs='?')
        where.add_argument('--library', metavar='ID', help='store as a shared library picture instead of one article\'s')
        if name == 'wikimedia':
            p.add_argument('title', help='File:… on Wikimedia Commons')
            p.add_argument('--allow-licence', action='store_true')
        if name == 'generate':
            p.add_argument('subject', help='what the picture shows, in English')
            p.add_argument('--model', default='gpt-image-1')
            p.add_argument('--quality', default='medium')
        if name == 'local':
            p.add_argument('file')
            p.add_argument('--credit', required=True, help='"Photo: Name / Source"')
            p.add_argument('--source', default=None)
        p.add_argument('--alt-en', required=True)
        p.add_argument('--alt-hu', required=True)
        p.add_argument('--alt-sk', required=True)
        p.add_argument('--focus', default='0.5,0.45')
        p.set_defaults(fn=fn)
    u = sub.add_parser('use', help='point articles at a library picture')
    u.add_argument('id')
    u.add_argument('slugs', nargs='+')
    u.set_defaults(fn=cmd_use)
    a = ap.parse_args()
    if a.cmd != 'use' and getattr(a, 'library', None) and not re.fullmatch(r'[a-z0-9][a-z0-9-]*', a.library):
        sys.exit('library id: lowercase letters, digits and dashes')
    a.fn(a)


if __name__ == '__main__':
    main()
