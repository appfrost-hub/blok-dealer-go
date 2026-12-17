#!/usr/bin/env python3
"""Maakt een kleine lijst speelbare nummers uit de Bassment-gegevens (data.json) voor de radio en de gsm-app in de game.
Gebruik: python3 bassment.py <data.json of URL> <uit.json>"""
import json, sys, time, re, random, urllib.request, collections
src, out = sys.argv[1], sys.argv[2]
if src.startswith('http'):
    req = urllib.request.Request(src, headers={'User-Agent': 'blok-dealer-go radio (persoonlijk spel)'})
    d = json.load(urllib.request.urlopen(req, timeout=120))
else:
    d = json.load(open(src))
now = time.time()
MIX = re.compile(r'podcast|mixtape|dj[ -]?set|\bsession\b|\bmix\s*\d|radio show|live at', re.I)
DANCE = re.compile(r'electro|break|idm|downtempo|trip.?hop|dub|techno|house|minimal|bass|garage|jungle|drum|dnb|club|acid|footwork|grime|dubstep|funk|disco|ghetto|juke|bleep|leftfield|electronic', re.I)
OFF = re.compile(r'\b(ambient|drone|noise|grindcore|field recording|classical|folk|metal|punk)\b', re.I)
FAM = [('drum & bass', r'drum.?(and|n|&).?bass|dnb|jungle'), ('dubstep', r'dubstep'), ('uk garage', r'uk garage|2.?step|garage'), ('footwork', r'footwork|juke'),
       ('breaks', r'breakbeat|breaks'), ('electro', r'electro\b|electro-'), ('acid', r'acid'), ('minimal', r'minimal'), ('dub techno', r'dub techno'), ('techno', r'techno'),
       ('house', r'house'), ('disco', r'disco|funk'), ('idm', r'idm|glitch|braindance'), ('trip-hop', r'trip.?hop'), ('downtempo', r'downtempo|chill'), ('dub', r'\bdub\b'),
       ('bass', r'bass'), ('hip-hop', r'hip.?hop|beats|rap'), ('synth', r'synth|wave'), ('ambient', r'ambient|drone'), ('experimental', r'experimental|noise'),
       ('jazz', r'jazz'), ('rock', r'rock|punk|metal'), ('pop', r'pop'), ('folk', r'folk|acoustic')]
def genre(x):
    tags = ' '.join(x.get('tags') or []).lower()
    for n, rx in FAM:
        if re.search(rx, tags): return n
    t = [g for g in (x.get('tags') or []) if g.lower() not in ('electronic', 'electronica', 'music', 'netlabel', 'free')]
    return t[0].lower() if t else 'electronic'
def ok(x):
    s = x.get('stream') or ''
    if not s or MIX.search(x.get('title', '')): return False
    m = re.search(r'token=(\d+)', s)
    if m: return int(m.group(1)) > now + 4*3600        # Bandcamp-link moet nog minstens 4 uur geldig zijn
    return x.get('source') in ('archive', 'audius')
pool = [x for x in d['releases'] if ok(x)]
random.seed(int(now // 3600))
random.shuffle(pool)
# om de beurt een genre, zodat alle genres evenveel aan bod komen; max 3 per label
by = collections.defaultdict(list)
for x in pool: by[genre(x)].append(x)
per = collections.Counter(); pick = []; gs = list(by); random.shuffle(gs)
while len(pick) < 600 and any(by[g] for g in gs):
    for g in gs:
        while by[g]:
            x = by[g].pop(); lab = (x.get('label') or x.get('artist') or '').lower()
            if per[lab] >= 3: continue
            per[lab] += 1; x['_k'] = g; pick.append(x); break
def tok(s):
    m = re.search(r'token=(\d+)', s or ''); return int(m.group(1)) if m else 0
res = {'t': int(now), 'src': 'Bassment (bassmentapp.github.io/Bassment)', 'n': [
    {k: v for k, v in {'t': x.get('title'), 'k': x.get('_k'), 'a': x.get('artist'), 'l': x.get('label'), 's': x.get('stream'), 'c': x.get('cover'),
                        'u': x.get('url'), 'g': (x.get('tags') or [])[:4], 'y': (x.get('date') or '')[:4], 'b': round(x['bpm']) if (x.get('bpm') or 0) > 0 else None,
                        'e': tok(x.get('stream'))}.items() if v}
    for x in pick]}
json.dump(res, open(out, 'w'), separators=(',', ':'), ensure_ascii=False)
print(len(pool), 'speelbaar,', len(res['n']), 'gekozen,', len(set(x.get('k') for x in res['n'])), 'genres,', sum(1 for x in res['n'] if 'e' in x), 'van Bandcamp')
