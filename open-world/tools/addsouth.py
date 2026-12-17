import xml.etree.ElementTree as ET, json, math, glob, sys
lat0, lon0, K, SHR = 51.1635, 4.9945, 0.8, 0.92
m = json.load(open(sys.argv[1]))
H = m['half']; EXT = [v/10 for v in m['ext']]
NEW = [(-760, 440, -300, 1260), (-960, 1180, -500, 3640)]   # x0,z0,x1,z1 (m)
N = {}; WAYS = {}
for f in sorted(glob.glob(sys.argv[3] + '/t_*.xml')):
    r = ET.parse(f).getroot()
    for n in r.iter('node'): N[n.get('id')] = (float(n.get('lat')), float(n.get('lon')))
    for w in r.iter('way'): WAYS[w.get('id')] = w
kx = math.cos(math.radians(lat0)) * 111320
def pt(ll): return ((ll[1]-lon0)*kx*K, (lat0-ll[0])*110540*K)
ROAD = {'primary':9,'secondary':8,'tertiary':7,'unclassified':6,'residential':6,'living_street':5.5,'service':4,
        'pedestrian':6,'footway':2.4,'path':2.2,'cycleway':2.4,'track':3,'primary_link':6,'secondary_link':6,'tertiary_link':6}
CAR = {'primary','secondary','tertiary','unclassified','residential','living_street','primary_link','secondary_link','tertiary_link'}
q = lambda v: round(v*10)
def old(p, mm=60): return any((abs(x) < H+mm and abs(z) < H+mm) or (EXT[0]-30 < x < EXT[2]+30 and EXT[1]-30 < z < EXT[3]+30) for x, z in p)
def new(p): return any(a-30 < x < c+30 and b-30 < z < d+30 for x, z in p for a, b, c, d in NEW)
# oude fly-over (Molseweg-werf) wordt een gewone weg
for r in m['roads']:
    if r.get('br'): del r['br']
cnt = {}
flat = lambda pp: [c for xz in pp for c in (q(xz[0]), q(xz[1]))]
BRID = '41874615'
for wid, w in WAYS.items():
    t = {x.get('k'): x.get('v') for x in w.iter('tag')}
    g = [N[nd.get('ref')] for nd in w.iter('nd') if nd.get('ref') in N]
    if len(g) < 2: continue
    p = [pt(ll) for ll in g]
    if not new(p): continue
    if old(p) and wid != BRID: continue
    closed = g[0] == g[-1] and len(g) > 3
    k = None
    if 'building' in t and closed:
        pp = p[:-1]; cx = sum(a for a,_ in pp)/len(pp); cz = sum(b for _,b in pp)/len(pp)
        pp = [(cx+(a-cx)*SHR, cz+(b-cz)*SHR) for a,b in pp]
        h = None
        try:
            if t.get('height'): h = float(t['height'].split()[0])
            elif t.get('building:levels'): h = float(t['building:levels'])*3.2+1.5
        except ValueError: pass
        ch = t.get('amenity') == 'place_of_worship' or t.get('building') in ('church','chapel','cathedral')
        if t.get('building') in ('garage','garages','shed','carport','roof','hut'): h = h or 3
        e = {'p': flat(pp)}
        if h: e['h'] = round(h, 1)
        if t.get('name'): e['n'] = t['name']
        k = 'church' if ch else 'bld'; m[k].append(e)
    elif t.get('highway') in ROAD:
        if t.get('area') == 'yes' and closed: m['sq'].append(flat(p)); k = 'sq'
        else:
            e = {'w': ROAD[t['highway']]*K, 'c': 1 if t['highway'] in CAR else 0, 'n': t.get('name',''), 'p': flat(p)}
            if wid == BRID: e['br'] = 1
            m['roads'].append(e); k = 'roads'
    elif t.get('railway') == 'rail': m['rail'].append(flat(p)); k = 'rail'
    elif t.get('natural') == 'water' or t.get('waterway') in ('river','stream','canal','ditch','drain') or t.get('water'):
        if t.get('tunnel') and t.get('waterway') != 'river': continue
        e = {'c': 1 if closed else 0, 'p': flat(p)}
        if not closed: e['w'] = round((80 if 'Albert' in t.get('name','') else {'river':7,'canal':14,'stream':2.6}.get(t.get('waterway'),1.6))*K, 1)
        m['water'].append(e); k = 'water'
    elif closed and (t.get('leisure') in ('park','garden','pitch','playground','sports_centre') or t.get('landuse') in ('grass','meadow','recreation_ground','cemetery','forest','village_green','allotments','farmland') or t.get('natural') in ('wood','scrub','grassland')):
        m['green'].append(flat(p)); k = 'green'
    elif closed and (t.get('amenity') == 'parking' or t.get('place') == 'square'):
        m['sq'].append(flat(p)); k = 'sq'
    if k: cnt[k] = cnt.get(k, 0) + 1
# bomen langs groen in het nieuwe stuk
import random; random.seed(7)
SG = []
for r in m['roads']:
    p = r['p']
    for i in range(0, len(p)-3, 2):
        x1, z1, x2, z2 = p[i]/10, p[i+1]/10, p[i+2]/10, p[i+3]/10
        if min(x1, x2) < -250 and max(z1, z2) > 400: SG.append((x1, z1, x2, z2, r['w']*0.65+2.5))
def segd(sg, x, z):
    x1, z1, x2, z2, _ = sg; dx, dz = x2-x1, z2-z1; L = dx*dx+dz*dz
    t = 0 if L == 0 else max(0, min(1, ((x-x1)*dx+(z-z1)*dz)/L))
    return math.hypot(x-x1-dx*t, z-z1-dz*t)
nt = 0
for a, b, c, d in NEW:
    for i in range(260):
        x = random.uniform(a, c); z = random.uniform(b, d)
        if any(segd(sg, x, z) < sg[4] for sg in SG): continue
        m['trees'].append([q(x), q(z)]); nt += 1
m['ext2'] = [[q(v) for v in r] for r in NEW]
assert any(r.get('br') for r in m['roads'])
json.dump(m, open(sys.argv[2], 'w'), separators=(',', ':'), ensure_ascii=False)
print(cnt, 'trees', nt)
