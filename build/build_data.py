#!/usr/bin/env python3
"""Builds data.js for the Island Green agent portal.

Sources (copied into ../src from the developer's Google Drive):
  aqua.xlsx      AQUAMARINE Boğaz Mansions by Island Green new (1).xlsx   (prices + statuses, 15.12.2026)
  aqua_tpl.xlsx  Aquamarine The Boğaz Mansion fiyat şablonu.xlsx          (floor, facing, gross/net, terraces, 17.08.2026)
  yalusa.xlsx    Yalusa Homes Price list (1).xlsx                          (prices + statuses, 25.11.2026)
  Green & Blue   price lists are pictures (GNB 1ST PHASE UPDATED.png, GNB 2D PHASE UPDATED 23.09.2026.png):
                 transcribed by hand below in GB_P1 / GB_P2.
Run: python3 build/build_data.py  (writes ../data.js)
"""
import json, os, re
import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'src')
OUT = os.path.join(HERE, '..', 'data.js')

def num(v):
    if isinstance(v, (int, float)):
        return float(v)
    return None

def clean(v):
    return re.sub(r'\s+', ' ', str(v or '')).strip()

# ---------------------------------------------------------------- Aquamarine
AQ_BLOCK = {'A': 'opal', 'B': 'mansion', 'C': 'mansion', 'D': 'jade', 'E': 'apt', 'F': 'apt', 'G': 'apt', 'H': 'apt'}
AQ_STONE = {'A': 'Opal', 'B': 'Heliodor', 'C': 'Amethyst', 'D': 'Jade', 'E': 'Lapis', 'F': 'Lapis', 'G': 'Onyx', 'H': 'Onyx'}
FACE = {'Güney': 'юг', 'Doğu': 'восток', 'Batı': 'запад', 'Güneydoğu': 'юго-восток', 'Kuzey': 'север'}

def aquamarine():
    tpl = {}
    ws = openpyxl.load_workbook(os.path.join(SRC, 'aqua_tpl.xlsx'), data_only=True).active
    for r in ws.iter_rows(min_row=2, values_only=True):
        if not r[0]:
            continue
        b, no, floor, rooms, kind, face, gross, net, bal, ter, pool = r[:11]
        rent = r[12]
        tv = clean(ter)
        tpl[(clean(b), int(no))] = dict(floor=clean(floor), face=FACE.get(clean(face), clean(face)), gross=num(gross), net=num(net),
                                        bal=num(bal) or None, ter=float(tv) if re.match(r'^[\d.]+$', tv) else None,
                                        pool=clean(pool), rentPct=5 if num(rent) else None)
    units = []
    ws = openpyxl.load_workbook(os.path.join(SRC, 'aqua.xlsx'), data_only=True).worksheets[0]
    for r in ws.iter_rows(min_row=2, values_only=True):
        if not r[0] or not isinstance(r[1], (int, float)):
            continue
        blk = clean(r[0])[0]
        no = int(r[1])
        rooms = clean(r[2]).replace(' ', '')
        kind = clean(r[3])
        area = num(r[4])
        price = num(r[5])
        st = 'a' if price else ('s' if 'SOLD' in clean(r[5]).upper() else 'r')
        t = tpl.get((blk, no), {})
        upper = 'PENTHOUSE' in kind
        typ = AQ_BLOCK[blk]
        floor = t.get('floor') or ('1' if upper else 'Zemin')
        floor_ru = '1-й этаж' if floor == '1' else ('Земля + 1-й этаж' if typ in ('opal', 'mansion', 'jade') else 'Цокольный (с садом)')
        outdoor = []
        if typ == 'apt':
            outdoor.append('Терраса на крыше' if upper else 'Свой сад')
        else:
            outdoor.append('Свой сад')
        u = dict(id=f'{blk}{no}', blk=f'{blk} · {AQ_STONE[blk]}', t=typ, rooms=rooms, floor=floor_ru,
                 net=t.get('net') or area, gross=t.get('gross') if typ != 'mansion' else None, bal=t.get('bal'), ter=t.get('ter'),
                 face=t.get('face'), pool={'Ortak': 'общий', 'Opsiyonel': 'частный — опция'}.get(t.get('pool', ''), None),
                 price=price, st=st, out=', '.join(outdoor), note='')
        if typ == 'apt':
            u['kind'] = 'Пентхаус с террасой на крыше' if upper else 'Апартаменты с садом'
            u['pool'] = u['pool'] or 'общий'
        elif typ == 'mansion':
            u['kind'] = 'Особняк 4+1'
        elif typ == 'opal':
            u['kind'] = 'Отдельная вилла 3+1'
        else:
            u['kind'] = 'Вилла-близнец 3+1'
        if price and (blk, no) in tpl and tpl[(blk, no)].get('rentPct'):
            u['rent'] = 5
        units.append(u)
    return units

# ---------------------------------------------------------------- Yalusa
YA_TYPE = {'ANDROMEDA': 'and', 'NORTHSTAR': 'north', 'AQUILA': 'aquila', 'ORION (DBLX)': 'orion', 'VELA': 'vela', 'LYRA (DBLX)': 'lyra', 'URSA MAJOR': 'ursa'}
YA_AREA = {  # from the architect drawings in "5. Floor plans/Architect drawing" (TOPLAM KAPALI ALAN)
    ('and', 'g'): dict(net=80, ter=25, roof=80),
    ('orion', 'g'): dict(net=106, ter=20),
    ('ursa', 'g'): dict(net=83, ter=10),
    ('ursa', '1'): dict(net=68, ter=7, roof=75),
}
DET = {'BAHÇE+ ÇATI TERAS': 'Сад и терраса на крыше', 'BAHÇE': 'Сад', 'ÇATI TERAS': 'Терраса на крыше', 'CORNER GARDEN': 'Угловой сад', 'CORNER TERRACE': 'Угловая терраса'}

def yalusa():
    ws = openpyxl.load_workbook(os.path.join(SRC, 'yalusa.xlsx'), data_only=True).active
    units = []
    for r in ws.iter_rows(min_row=3):
        v = {c.column_letter: c.value for c in r}
        if not v.get('B') or not v.get('D'):
            continue
        floor = clean(v.get('A'))
        typ = YA_TYPE.get(clean(v['D']), 'x')
        no = v['C']
        no = str(int(no)) if isinstance(no, float) else clean(no)
        price = num(v.get('F'))
        flags = ' '.join(clean(v.get(k)) for k in 'GHI').upper()
        st = 'a' if 'AVAILABLE' in flags and price else ('r' if 'RESERVED' in flags else 's')
        det = clean(v.get('G'))
        fl = 'g' if floor.startswith('Zemin') and '+1' not in floor else ('d' if '+1' in floor else '1')
        area = YA_AREA.get((typ, 'g' if fl in ('g', 'd') else '1'), {})
        u = dict(id=no, blk='Блок ' + clean(v['B']), t=typ, rooms=clean(v['E']),
                 floor='Одноэтажный дом' if typ in ('and', 'north') else {'g': 'Цокольный (с садом)', 'd': 'Дуплекс: земля + 1-й этаж', '1': '1-й этаж'}[fl],
                 net=area.get('net'), ter=area.get('ter'), roof=area.get('roof'), price=price, st=st,
                 out=DET.get(det, det.title()), pool='общий')
        units.append(u)
    return units

# ---------------------------------------------------------------- Green & Blue (transcribed from the price-list pictures)
# phase, block, no, old no, floor, type, closed m2, total m2, land m2, price, details, status
GB_P1 = [
    *[(1, 'A', i, None, 'g', 'sunset', 83, 124.5, l, None, 'Угловой сад, вид на море', 's') for i, l in zip(range(1, 9), [455, 481, 442, 481, 310, 401, 343, 295])],
    (1, 'A', 9, None, 'g', 'sunset', 83, 124.5, 296, 300000, 'Угловой сад, вид на море', 'a'),
    (1, 'B', 1, 10, 'g', 'sunset', 83, 124.5, 370, None, 'Угловой сад, вид на море', 's'),
    (1, 'E', 1, 11, 'g', 'valley', 50, 73.5, None, None, 'Сад', 's'),
    (1, 'E', 2, 12, 'g', 'valley', 50, 80, None, None, 'Сад', 's'),
    (1, 'E', 3, 13, '1', 'valley', 50, 164.5, None, None, 'Пентхаус', 's'),
    (1, 'C', 1, 14, 'g', 'seize', 83, 105, 265, None, 'Сад', 's'),
    (1, 'C', 2, 15, 'g', 'seize', 83, 105, 265, None, 'Сад', 's'),
    (1, 'C', 3, 16, 'g', 'seize', 83, 105, 248, 265000, 'Сад', 'a'),
    (1, 'C', 4, 17, 'g', 'seize', 83, 105, 242, 270000, 'Сад', 'a'),
    (1, 'D', 1, 18, 'g', 'rise', 61, 104, None, None, 'Сад и бассейн (угловая)', 's'),
    (1, 'D', 2, 19, 'g', 'rise', 61, 73.5, None, None, 'Сад и бассейн', 's'),
    (1, 'D', 3, 20, 'g', 'rise', 61, 73.5, None, None, 'Сад и бассейн', 's'),
    (1, 'D', 4, 21, 'g', 'rise', 61, 73.5, None, None, 'Сад и бассейн', 's'),
    (1, 'D', 5, 22, 'g', 'rise', 61, 108, None, 125000, 'Сад у бассейна (угловая), терраса', 'a'),
    (1, 'D', 6, 23, '1', 'rise', 75, 150, None, None, 'Вид на бассейн и море (угловая)', 's'),
    (1, 'D', 7, 24, '1', 'rise', 61, 122, None, 140000, 'Вид на бассейн и море, терраса', 'a'),
    (1, 'D', 8, 25, '1', 'rise', 61, 122, None, None, 'Вид на бассейн и море', 's'),
    (1, 'D', 9, 26, '1', 'rise', 61, 122, None, None, 'Вид на бассейн и море', 's'),
    (1, 'D', 10, 27, '1', 'rise', 75, 150, None, None, 'Вид на бассейн и море (угловая)', 's'),
]
GB_P2 = [
    (2, 'A', 1, 28, 'g', 'sunset', 83, 124.5, 329.4, 320000, 'Угловой сад, вид на море', 'a'),
    (2, 'A', 2, 29, 'g', 'sunset', 83, 124.5, 329.4, 320000, 'Угловой сад, вид на море', 'a'),
    (2, 'A', 3, 30, 'g', 'sunset', 83, 124.5, 329.4, 320000, 'Угловой сад, вид на море', 'a'),
    (2, 'A', 4, 31, 'g', 'sunset', 83, 124.5, 415.57, None, 'Угловой сад, вид на море', 's'),
    (2, 'A', 5, 32, 'g', 'sunset', 83, 124.5, 396.12, 320000, 'Угловой сад, вид на море', 'a'),
    (2, 'A', 6, 33, 'g', 'sunset', 83, 124.5, 356, None, 'Угловой сад, вид на море', 's'),
    (2, 'B', 1, 34, 'g', 'valley', 50, 73, 73, 120000, 'Сад, вид на море', 'a'),
    (2, 'B', 2, 35, 'g', 'valley', 50, 73, 73, 120000, 'Сад, вид на море', 'a'),
    (2, 'B', 3, 36, 'g', 'valley', 50, 100, 73, None, 'Сад, вид на море', 's'),
    (2, 'C', 1, 37, 'g', 'seize', 83, 105, 218, None, 'Сад и бассейн', 's'),
    (2, 'C', 2, 38, 'g', 'seize', 83, 105, 218, None, 'Сад и бассейн', 's'),
    (2, 'C', 3, 39, 'g', 'seize', 83, 105, 261, None, 'Сад и бассейн', 's'),
    (2, 'C', 4, 40, 'g', 'seize', 83, 105, 261, 275000, 'Сад и бассейн', 'a'),
    (2, 'D', 1, 41, 'g', 'rise', 75, 104, 104, 125000, 'Сад и бассейн', 'a'),
    (2, 'D', 2, 42, 'g', 'rise', 61, 73.5, 73.5, None, 'Сад и бассейн', 's'),
    (2, 'D', 3, 43, 'g', 'rise', 61, 73.5, 73.5, None, 'Сад и бассейн', 's'),
    (2, 'D', 4, 44, 'g', 'rise', 61, 73.5, 73.5, 120000, 'Сад и бассейн', 'a'),
    (2, 'D', 5, 45, 'g', 'rise', 75, 108, 108, None, 'Сад и бассейн', 's'),
    *[(2, 'D', n, o, '1', 'rise', a, b, b, None, 'Сад и бассейн', 's') for n, o, a, b in [(6, 46, 75, 150), (7, 47, 61, 122), (8, 48, 61, 122), (9, 49, 61, 122), (10, 50, 75, 150)]],
]
GB_ROOMS = {'sunset': '2+1', 'seize': '2+1', 'rise': '1+1', 'valley': '1+1'}

def greenblue():
    units = []
    for ph, b, no, old, fl, typ, closed, total, land, price, det, st in GB_P1 + GB_P2:
        units.append(dict(id=f'{ph}-{b}{no}', label=f'Фаза {ph} · {b}{no}', blk=f'Фаза {ph} · блок {b}', t=typ, rooms=GB_ROOMS[typ],
                          floor='1-й этаж' if fl == '1' else ('Одноэтажная вилла' if typ in ('sunset', 'seize') else 'Цокольный (с садом)'),
                          net=closed, gross=total, land=land, price=price, st=st, out=det, old=old, pool='общий'))
    return units


def main():
    data = {
        'aq': aquamarine(),
        'ya': yalusa(),
        'gb': greenblue(),
    }
    tpl = open(os.path.join(HERE, 'data.tpl.js'), encoding='utf8').read()
    for k, v in data.items():
        tpl = tpl.replace('/*UNITS:' + k + '*/[]', json.dumps(v, ensure_ascii=False, separators=(',', ':')).replace('},{', '},\n    {'))
    open(OUT, 'w', encoding='utf8').write(tpl)
    for k, v in data.items():
        print(k, len(v), 'units,', sum(u['st'] == 'a' for u in v), 'available,', sum(u['st'] == 'r' for u in v), 'reserved')


if __name__ == '__main__':
    main()
