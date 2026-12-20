#!/usr/bin/env python3
"""Voegt heel Geel (OpenStreetMap) toe rond de bestaande spelkaart.

Gebruik: python3 addgeel.py <geel3d_ow.json> <uit.json> <map met OSM-tegels t_*.xml>

- Alles wat al in de kaart zit (het centrum, de oostkant en de zuidcorridor) blijft ongewijzigd.
- Nieuwe wegen, gebouwen, water, groen en spoor komen erbij in het gebied dat de tegels dekken.
- Nieuwe wegen krijgen 'o':1 zodat het spel er missieplekken buiten kan laten.
- De speelbare grens wordt een extra rechthoek in 'ext2'.
- Zelfde projectie als de rest van de kaart (lat0/lon0, schaal K=0,8).
"""
import xml.etree.ElementTree as ET, json, math, glob, sys, random

lat0, lon0, K, SHR = 51.1635, 4.9945, 0.8, 0.92
m = json.load(open(sys.argv[1]))
H = m['half']
OLD = [(-H, -H, H, H), tuple(v/10 for v in m['ext'])] + [tuple(v/10 for v in r) for r in m.get('ext2', [])]

N = {}; WAYS = {}
lat_min = lon_min = 1e9; lat_max = lon_max = -1e9
for f in sorted(glob.glob(sys.argv[3] + '/t_*.xml')):
    r = ET.parse(f).getroot()
    b = r.find('bounds')
    if b is not None:
        lat_min = min(lat_min, float(b.get('minlat'))); lat_max = max(lat_max, float(b.get('maxlat')))
        lon_min = min(lon_min, float(b.get('minlon'))); lon_max = max(lon_max, float(b.get('maxlon')))
    for n in r.iter('node'): N[n.get('id')] = (float(n.get('lat')), float(n.get('lon')))
    for w in r.iter('way'): WAYS[w.get('id')] = w

kx = math.cos(math.radians(lat0)) * 111320
def pt(ll): return ((ll[1]-lon0)*kx*K, (lat0-ll[0])*110540*K)
X0, Z1 = pt((lat_min, lon_min)); X1, Z0 = pt((lat_max, lon_max))
REG = (X0+40, Z0+40, X1-40, Z1-40)   # speelbaar gebied (iets binnen de rand van de tegels)
print('gebied', [round(v) for v in REG])

ROAD = {'primary':9,'secondary':8,'tertiary':7,'unclassified':6,'residential':6,'living_street':5.5,'service':4,
        'pedestrian':6,'footway':2.4,'path':2.2,'cycleway':2.4,'track':3,'primary_link':6,'secondary_link':6,'tertiary_link':6}
CAR = {'primary','secondary','tertiary','unclassified','residential','living_street','primary_link','secondary_link','tertiary_link'}
q = lambda v: round(v*10)
def inR(x, z, r, mm=0): return r[0]-mm < x < r[2]+mm and r[1]-mm < z < r[3]+mm
def old(x, z, mm=25): return any(inR(x, z, r, mm) for r in OLD)
def reg(x, z): return inR(x, z, REG)
flat = lambda pp: [c for xz in pp for c in (q(xz[0]), q(xz[1]))]

cnt = {}
def add(k, e): m[k].append(e); cnt[k] = cnt.get(k, 0) + 1
FOREST = []
for wid, w in WAYS.items():
    t = {x.get('k'): x.get('v') for x in w.iter('tag')}
    g = [N[nd.get('ref')] for nd in w.iter('nd') if nd.get('ref') in N]
    if len(g) < 2: continue
    p = [pt(ll) for ll in g]
    closed = g[0] == g[-1] and len(g) > 3
    if t.get('highway') in ROAD and not (t.get('area') == 'yes' and closed):
        if t.get('access') in ('private', 'no') and t['highway'] in ('service', 'track'): continue
        if t.get('tunnel') == 'yes' or t.get('layer', '0').startswith('-'): continue
        # stukjes buiten het bestaande gebied; het eerste punt binnen blijft erbij zodat de wegen aansluiten
        runs, cur = [], []
        for i in range(len(p)-1):
            a, b = p[i], p[i+1]
            keep = (not old(*a, 0) or not old(*b, 0)) and (reg(*a) or reg(*b))
            if keep:
                if not cur: cur = [a]
                cur.append(b)
            elif cur: runs.append(cur); cur = []
        if cur: runs.append(cur)
        for rr in runs:
            if len(rr) < 2: continue
            e = {'w': ROAD[t['highway']]*K, 'c': 1 if t['highway'] in CAR else 0, 'n': t.get('name', ''), 'p': flat(rr), 'o': 1}
            add('roads', e)
        continue
    cx = sum(a for a, _ in p)/len(p); cz = sum(b for _, b in p)/len(p)
    if old(cx, cz) or not reg(cx, cz): continue
    if 'building' in t and closed:
        pp = p[:-1]; pp = [(cx+(a-cx)*SHR, cz+(b-cz)*SHR) for a, b in pp]
        area = abs(sum(pp[i][0]*pp[(i+1) % len(pp)][1]-pp[(i+1) % len(pp)][0]*pp[i][1] for i in range(len(pp))))/2
        if area < 6: continue
        h = None
        try:
            if t.get('height'): h = float(t['height'].split()[0])*K
            elif t.get('building:levels'): h = (float(t['building:levels'])*3.2+1.5)*K
        except ValueError: pass
        ch = t.get('amenity') == 'place_of_worship' or t.get('building') in ('church', 'chapel', 'cathedral')
        bt = t.get('building')
        if not h:
            # buiten het centrum: vooral lage huizen, schuren en loodsen
            rnd = random.Random(int(wid))
            if bt in ('garage', 'garages', 'shed', 'carport', 'roof', 'hut', 'greenhouse') or area < 30: h = 2.6 + rnd.random()*.8
            elif bt in ('industrial', 'warehouse', 'farm_auxiliary', 'barn', 'commercial', 'retail') or area > 600: h = 5.5 + rnd.random()*2.5
            elif bt in ('apartments',): h = 9 + rnd.random()*4
            else: h = 5 + rnd.random()*2.2
        e = {'p': flat(pp), 'h': round(h, 1), 'o': 1}
        if t.get('name'): e['n'] = t['name']
        add('church' if ch else 'bld', e)
    elif t.get('highway') in ROAD and closed:
        add('sq', flat(p))
    elif t.get('railway') == 'rail':
        add('rail', flat(p))
    elif t.get('natural') == 'water' or t.get('waterway') in ('river', 'stream', 'canal') or t.get('water') or t.get('landuse') in ('reservoir', 'basin'):
        if t.get('tunnel'): continue
        e = {'c': 1 if closed else 0, 'p': flat(p)}
        if not closed: e['w'] = round((80 if 'Albert' in t.get('name', '') else {'river': 7, 'canal': 14, 'stream': 2.6}.get(t.get('waterway'), 1.6))*K, 1)
        add('water', e)
    elif closed and (t.get('leisure') in ('park', 'garden', 'pitch', 'playground', 'sports_centre', 'golf_course') or t.get('landuse') in ('grass', 'meadow', 'recreation_ground', 'cemetery', 'forest', 'village_green', 'allotments') or t.get('natural') in ('wood', 'scrub', 'heath', 'grassland')):
        add('green', flat(p))
        if t.get('landuse') == 'forest' or t.get('natural') == 'wood': FOREST.append(p)
    elif closed and (t.get('amenity') == 'parking' or t.get('place') == 'square'):
        add('sq', flat(p))

# bomen in bossen (niet te veel: de gsm moet het kunnen tekenen)
random.seed(11)
def inpoly(x, z, p):
    c = False; j = len(p)-1
    for i in range(len(p)):
        xi, zi = p[i]; xj, zj = p[j]
        if (zi > z) != (zj > z) and x < (xj-xi)*(z-zi)/(zj-zi)+xi: c = not c
        j = i
    return c
nt = 0; budget = 5000
area_tot = 0; AR = []
for p in FOREST:
    xs = [a for a, _ in p]; zs = [b for _, b in p]
    a = (max(xs)-min(xs))*(max(zs)-min(zs)); AR.append(a); area_tot += a
for p, a in zip(FOREST, AR):
    n = int(budget*a/area_tot) if area_tot else 0
    xs = [a2 for a2, _ in p]; zs = [b for _, b in p]
    for _ in range(n*2):
        if n <= 0: break
        x = random.uniform(min(xs), max(xs)); z = random.uniform(min(zs), max(zs))
        if inpoly(x, z, p) and reg(x, z): m['trees'].append([q(x), q(z)]); nt += 1; n -= 1

m['geel'] = [q(v) for v in REG]   # speelbaar gebied van heel Geel
json.dump(m, open(sys.argv[2], 'w'), separators=(',', ':'), ensure_ascii=False)
print(cnt, 'bomen', nt)
