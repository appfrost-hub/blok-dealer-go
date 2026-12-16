#!/usr/bin/env python3
"""Bouwt open-world/game.js: src/base.js met alle src/ow_*.js ingevoegd op de /*@@OW@@*/-plek."""
import glob, os
here = os.path.dirname(os.path.abspath(__file__))
base = open(os.path.join(here, 'src', 'base.js'), encoding='utf-8').read()
mods = sorted(glob.glob(os.path.join(here, 'src', 'ow_*.js')))
body = '\n'.join(open(m, encoding='utf-8').read() for m in mods)
assert base.count('/*@@OW@@*/') == 1
out = base.replace('/*@@OW@@*/', body)
open(os.path.join(here, 'game.js'), 'w', encoding='utf-8').write(out)
print('game.js gebouwd:', len(out), 'tekens,', len(mods), 'modules')
