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
import hashlib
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
    # publisher press kits: editorial use only, never graded or otherwise changed
    'press': {'en': 'Image: {who}, press material', 'hu': 'Kép: {who}, sajtóanyag', 'sk': 'Obrázok: {who}, tlačový materiál'},
}

# the look every generated picture is asked for, so it sits with the photos
HOUSE_PROMPT = (
    'Documentary editorial photograph for a news website. {subject}. '
    'Natural light, realistic textures, 35mm lens, shallow depth of field, calm composition with space around the subject, '
    'muted colours with cool blue shadows. No text, no letters, no logos, no watermarks, no recognisable real people.'
)


# the least time between two requests to one host (Wikimedia asks for a slow, steady pace)
PACE = {'commons.wikimedia.org': 1.0, 'upload.wikimedia.org': 2.5}
_last = {}


def get(url, data=None, headers=None, timeout=60, tries=5):
    req = urllib.request.Request(url, data=data, headers={'User-Agent': UA, **(headers or {})})
    host = urllib.parse.urlsplit(url).hostname
    for attempt in range(tries):
        gap = PACE.get(host, 0) - (time.time() - _last.get(host, 0))
        if gap > 0:
            time.sleep(gap)
        _last[host] = time.time()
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
    q = urllib.parse.urlencode({'format': 'json', 'formatversion': '2', **params})
    return json.loads(get(f'{COMMONS}?{q}'))


def strip_html(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()


def plain(url):
    """Thumbnails are served from upload.wikimedia.org too; drop the tracking query."""
    if not url:
        return url
    return url.split('?')[0].replace('://thumb.wikimedia.org/', '://upload.wikimedia.org/')


def small_of(original):
    """330 px is one of the thumbnail widths Wikimedia serves without rendering a new one."""
    m = re.match(r'(https://upload\.wikimedia\.org/wikipedia/commons)/(\w/\w\w)/([^/]+)$', original or '')
    return f'{m.group(1)}/thumb/{m.group(2)}/{m.group(3)}/330px-{m.group(3)}' if m else None


def info_for(titles):
    data = commons({
        'action': 'query', 'titles': '|'.join(titles), 'prop': 'imageinfo',
        'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': '1920',
    })
    out = []
    for p in data.get('query', {}).get('pages', []):
        ii = (p.get('imageinfo') or [{}])[0]
        meta = ii.get('extmetadata', {})
        lic = strip_html(meta.get('LicenseShortName', {}).get('value', ''))
        out.append({
            'title': p.get('title'),
            'width': ii.get('width'), 'height': ii.get('height'), 'mime': ii.get('mime'),
            'url': plain(ii.get('thumburl') or ii.get('url')),
            'small': small_of(plain(ii.get('url'))),
            'desc': strip_html(meta.get('ImageDescription', {}).get('value', ''))[:160],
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


def cmd_sheet(a):
    """Contact sheets to choose from: one row of candidates per query, numbered."""
    from PIL import Image, ImageDraw
    os.makedirs(a.out, exist_ok=True)
    found = json.load(open(os.path.join(a.out, 'candidates.json'))) if os.path.exists(os.path.join(a.out, 'candidates.json')) else {}
    jobs = [l.split('|', 1) for l in open(a.queries, encoding='utf8').read().splitlines() if '|' in l and not l.startswith('#')]
    for key, query in jobs:
        key, query = key.strip(), query.strip()
        if key in found and (found[key]['query'] == query or not a.retry_empty) and (found[key]['items'] or not a.retry_empty):
            continue
        data = commons({'action': 'query', 'list': 'search', 'srsearch': f'{query} filetype:bitmap', 'srnamespace': '6', 'srlimit': '20'})
        titles = [r['title'] for r in data.get('query', {}).get('search', [])]
        good = [r for r in (info_for(titles) if titles else []) if r['ok'] and (r['width'] or 0) >= 1600 and (r['width'] or 0) >= 1.2 * (r['height'] or 1)]
        found[key] = {'query': query, 'items': good[: a.per]}
        json.dump(found, open(os.path.join(a.out, 'candidates.json'), 'w'), ensure_ascii=False, indent=1)
        print(key, len(good), file=sys.stderr)
    keys = [k.strip() for k, _ in jobs]
    if a.no_thumbs:
        print('candidates in', a.out)
        return
    W, H, pad = 330, 186, 6
    for page in range(0, len(keys), a.rows):
        chunk = keys[page: page + a.rows]
        sheet = Image.new('RGB', (pad + a.per * (W + pad), len(chunk) * (H + 22 + pad) + pad), (235, 235, 235))
        d = ImageDraw.Draw(sheet)
        for r, key in enumerate(chunk):
            y = pad + r * (H + 22 + pad)
            d.text((pad, y + 2), f'{key}: {found[key]["query"]}', fill=(0, 0, 0))
            for c, item in enumerate(found[key]['items'][: a.per]):
                x = pad + c * (W + pad)
                cache = os.path.join(a.out, 'thumbs', re.sub(r'[^\w.-]', '_', item['title'])[:120] + '.jpg')
                os.makedirs(os.path.dirname(cache), exist_ok=True)
                if not os.path.exists(cache) and item.get('small'):
                    try:
                        open(cache, 'wb').write(get(item['small']))
                    except Exception as e:  # noqa: BLE001
                        print('thumb failed', item['title'], e, file=sys.stderr)
                        continue
                if os.path.exists(cache):
                    im = house_style.crop_16_9(Image.open(cache).convert('RGB'), 0.5, 0.45).resize((W, H))
                    sheet.paste(im, (x, y + 20))
                    d.rectangle((x, y + 20, x + 22, y + 36), fill=(0, 0, 0))
                    d.text((x + 6, y + 22), str(c), fill=(255, 255, 255))
        sheet.save(os.path.join(a.out, f'sheet-{page // a.rows + 1:02d}.png'))
    print('sheets in', a.out)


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


NEWS_TAGS = {'ai-news', 'it-news', 'news', 'ai-hírek', 'it-hírek', 'ai-správy', 'it-správy', 'hírek', 'správy'}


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


def finish(slug, source_file, credits, source_url, alts, focus, library=None, plain=(), match=None):
    if library:
        # one shared picture: no per-article share picture, recorded in library.json
        out = os.path.join(LIBRARY_DIR, library)
        sys.argv = ['house_style', source_file, library, '--focus', focus, '--force', '--out', out, *plain]
        house_style.main()
        lib = load_library()
        old = lib.get(library, {})
        lib[library] = {'cover': f'/images/library/{library}/cover.webp', 'alt': alts, 'credit': credits, 'source': source_url}
        if match or old.get('match'):
            lib[library]['match'] = match or old['match']
        save_library(lib)
        print(f'ok library {library}: {credits["en"]}')
        return
    sys.argv = ['house_style', source_file, slug, '--focus', focus, '--force', *plain] + ([] if is_news(slug) or plain else ['--share'])
    house_style.main()
    set_frontmatter(slug, {
        lang: {'cover': f'/articles/{slug}/cover.webp', 'coverAlt': alts.get(lang), 'coverCredit': credits[lang], 'coverSource': source_url}
        for lang in ('en', 'hu', 'sk')
    })
    print(f'ok {slug}: {credits["en"]}')


def article_meta(slug):
    path = os.path.join(ARTICLES, slug, 'en.md')
    if not os.path.exists(path):
        return None
    head = open(path, encoding='utf8').read().split('\n---', 1)[0]
    title = re.search(r'^title:\s*(.+)$', head, re.M)
    tags = re.search(r'^tags:\s*\[(.*)\]', head, re.M)
    return {
        'title': title.group(1).strip().strip('"\'') if title else '',
        'tags': [t.strip().strip('"\'').lower() for t in tags.group(1).split(',')] if tags else [],
        'cover': (re.search(r'^cover:\s*"?([^"\n]+)', head, re.M) or [None, None])[1],
    }


def pick_from_library(slug, meta, lib):
    """Pick a shared picture for a news brief. A company or product named in the title wins,
    then pictures of the brief's main topic (its first tag that a picture knows), then the sum
    of tag weights, rarer tags weighing more. With no fitting tag a fallback picture for the
    news tag is used. Among equally good pictures the slug decides, so neighbours rarely match."""
    title = meta['title']
    tags = [t for t in meta['tags'] if t not in NEWS_TAGS]
    known = {t for item in lib.values() for t in (item.get('match') or {}).get('weight', {})}
    main = next((t for t in tags if t in known), None)
    scored = []
    for pid, item in lib.items():
        m = item.get('match') or {}
        w = m.get('weight', {})
        named = any(re.search(r'\b' + re.escape(x) + r'\b', title) for x in m.get('words', []))
        # every picture of a named company or product fits equally well
        # a game's own press picture (priority 2) beats its company's picture (1)
        scored.append(((m.get('priority', 1), True, 0) if named else (0, main in w, sum(w[t] for t in tags if t in w)), pid))
    top = max((s for s, _ in scored), default=(0, False, 0))
    if top[0] or top[2]:
        best = [pid for s, pid in scored if s == top]
    else:
        best = [pid for pid, item in lib.items() if set((item.get('match') or {}).get('fallback', [])) & set(meta['tags'])]
    if not best:
        return None
    return sorted(best)[int(hashlib.sha1(slug.encode()).hexdigest(), 16) % len(best)]


def cmd_auto(a):
    lib = load_library()
    slugs = a.slugs or sorted(d for d in os.listdir(ARTICLES) if not d.startswith('_'))
    done = 0
    for slug in slugs:
        meta = article_meta(slug)
        if not meta or not is_news(slug):
            continue
        # an article's own picture always stays, a library one only changes with --redo
        if meta['cover'] and not (a.redo and meta['cover'].startswith('/images/library/')):
            continue
        pid = pick_from_library(slug, meta, lib)
        if not pid:
            print(f'no match {slug}: {meta["tags"]}', file=sys.stderr)
            continue
        item = lib[pid]
        if not a.dry_run:
            set_frontmatter(slug, {
                lang: {'cover': item['cover'], 'coverAlt': item['alt'].get(lang), 'coverCredit': item['credit'][lang], 'coverSource': item.get('source')}
                for lang in ('en', 'hu', 'sk')
            })
        done += 1
        if a.verbose:
            print(f'{slug} -> {pid}')
    print(f'{done} news briefs got a library picture{" (dry run)" if a.dry_run else ""}')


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


def cmd_press(a):
    """A picture from a publisher's or developer's press kit: kept as it is (only scaled), credited to them."""
    if a.url:
        tmp = tempfile.NamedTemporaryFile(suffix='.img', delete=False)
        tmp.write(get(a.url, timeout=120))
        tmp.close()
        source_file = tmp.name
    else:
        source_file = a.file
    credits = {lang: LABEL['press'][lang].format(who=a.publisher) for lang in ('en', 'hu', 'sk')}
    match = {'words': a.words, 'priority': 2} if a.words else None
    plain = ['--plain'] + (['--allow-crop'] if a.allow_crop else [])
    finish(a.slug, source_file, credits, a.source, alts_of(a), a.focus, a.library, plain, match)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    s = sub.add_parser('search')
    s.add_argument('query')
    s.add_argument('--limit', type=int, default=20)
    s.add_argument('--all', action='store_true', help='also list small, portrait or not freely licensed files')
    s.set_defaults(fn=cmd_search)
    for name, fn in (('wikimedia', cmd_wikimedia), ('generate', cmd_generate), ('local', cmd_local), ('press', cmd_press)):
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
        if name == 'press':
            src = p.add_mutually_exclusive_group(required=True)
            src.add_argument('--file', help='picture downloaded from the press kit')
            src.add_argument('--url', help='direct link to the picture in the press kit')
            p.add_argument('--publisher', required=True, help='who the credit names, e.g. "Pearl Abyss"')
            p.add_argument('--source', required=True, help='press kit page whose terms allow editorial use')
            p.add_argument('--words', nargs='+', help='with --library: game names in English titles that get this picture')
            p.add_argument('--allow-crop', action='store_true', help='only if the press terms allow cropping')
        if name == 'local':
            p.add_argument('file')
            p.add_argument('--credit', required=True, help='"Photo: Name / Source"')
            p.add_argument('--source', default=None)
        p.add_argument('--alt-en', required=True)
        p.add_argument('--alt-hu', required=True)
        p.add_argument('--alt-sk', required=True)
        p.add_argument('--focus', default='0.5,0.45')
        p.set_defaults(fn=fn)
    sh = sub.add_parser('sheet', help='contact sheets of candidates for a list of "key|query" lines')
    sh.add_argument('queries')
    sh.add_argument('--out', default='/tmp/cover-sheets')
    sh.add_argument('--per', type=int, default=4)
    sh.add_argument('--rows', type=int, default=6)
    sh.add_argument('--retry-empty', action='store_true', help='search again for keys that found nothing or whose query changed')
    sh.add_argument('--no-thumbs', action='store_true', help='only collect candidates, draw no sheets')
    sh.set_defaults(fn=cmd_sheet)
    au = sub.add_parser('auto', help='give news briefs without a picture one from the library, by title and tags')
    au.add_argument('slugs', nargs='*')
    au.add_argument('--redo', action='store_true', help='also replace library pictures already set')
    au.add_argument('--dry-run', action='store_true')
    au.add_argument('--verbose', '-v', action='store_true')
    au.set_defaults(fn=cmd_auto)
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
