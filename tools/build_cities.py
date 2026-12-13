"""Build app/data/cities.tsv from GeoNames cities5000.txt (CC BY 4.0, https://www.geonames.org/).

    python -I tools/build_cities.py path/to/cities5000.txt app/data/cities.tsv

Output, UTF-8, tab-separated:
    line 1   '#' + attribution
    line 2   time-zone names joined by '|'  (rows refer to them by index)
    rows     name, country code, latitude, longitude, zone index, population, alternate names ('|'-joined)
Alternate names are kept only for places of 300,000+ people, and only plain-ASCII ones
(for older or English names such as Bombay, Madras, Calcutta, Poona).
"""
import sys, re, datetime

src, dst = sys.argv[1], sys.argv[2]
rows, zones, zi = [], [], {}
for line in open(src, encoding='utf-8'):
    f = line.rstrip('\n').split('\t')
    if len(f) < 19:
        continue
    name, ascii_name, alts = f[1], f[2], f[3]
    lat, lon, cc, pop, tz = float(f[4]), float(f[5]), f[8], int(f[14] or 0), f[17]
    if not tz:
        continue
    if tz not in zi:
        zi[tz] = len(zones); zones.append(tz)
    keep = []
    if ascii_name and ascii_name != name:
        keep.append(ascii_name)
    if pop >= 300000:
        seen = {name.lower(), ascii_name.lower()}
        for a in alts.split(','):
            a = a.strip()
            if re.fullmatch(r"[A-Za-z][A-Za-z .'-]{2,30}", a) and not a.isupper() and a.lower() not in seen:
                seen.add(a.lower()); keep.append(a)
            if len(keep) >= 20:
                break
    rows.append((name, cc, f'{lat:.4f}', f'{lon:.4f}', str(zi[tz]), str(pop), '|'.join(keep)))
rows.sort(key=lambda r: -int(r[5]))
with open(dst, 'w', encoding='utf-8', newline='\n') as out:
    out.write(f'#GeoNames cities5000, CC BY 4.0, https://www.geonames.org/ (built {datetime.date.today().isoformat()})\n')
    out.write('|'.join(zones) + '\n')
    for r in rows:
        out.write('\t'.join(r) + '\n')
print(len(rows), 'places,', len(zones), 'zones')
