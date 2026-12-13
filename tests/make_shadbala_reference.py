"""Generate tests/shadbala_reference.json: PyJHora 5.0.6 Shadbala parts for a set of charts.

PyJHora is an independent open-source implementation (it cites B.V. Raman's tables). It is
used only as a cross-check and is not shipped. Run with a Python that has PyJHora installed:
    python -I tests/make_shadbala_reference.py
"""
import json, os, warnings
warnings.filterwarnings('ignore')
from jhora import const, utils
from jhora.panchanga import drik
from jhora.horoscope.chart import strength as st, charts

CHARTS = [
    # name, y, m, d, h, mi, lat, lon, tz hours
    ['Mumbai 1990 (before sunrise)', 1990, 6, 15, 5, 30, 19.076, 72.8777, 5.5],
    ['Delhi 1985 afternoon', 1985, 3, 10, 14, 20, 28.6139, 77.2090, 5.5],
    ['Chennai 1975 morning', 1975, 11, 2, 10, 5, 13.0827, 80.2707, 5.5],
    ['London 2000 noon', 2000, 1, 1, 12, 0, 51.5074, -0.1278, 0.0],
    ['New York 1969 afternoon', 1969, 7, 20, 16, 17, 40.7128, -74.0060, -4.0],
    ['Sydney 2010 morning', 2010, 8, 15, 9, 30, -33.8688, 151.2093, 10.0],
    ['Kolkata 1950 morning', 1950, 1, 26, 10, 15, 22.5726, 88.3639, 5.5],
    ['Bengaluru 2023 evening', 2023, 9, 5, 19, 45, 12.9716, 77.5946, 5.5],
]

def lord(arr):
    for i, v in enumerate(arr[:7]):
        if v: return ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa'][i]
    return None

out = []
for name, y, mo, d, h, mi, lat, lon, tz in CHARTS:
    drik.set_ayanamsa_mode('LAHIRI')
    place = drik.Place('x', lat, lon, tz)
    jd = utils.julian_day_number(drik.Date(y, mo, d), (h, mi, 0))
    sv1 = charts.divisional_chart(jd, place, divisional_chart_factor=1)[:const._pp_count_upto_ketu]
    sv9 = charts.divisional_chart(jd, place, divisional_chart_factor=9)[:const._pp_count_upto_ketu]
    r = lambda v: [round(float(x), 2) for x in list(v)[:7]]
    out.append({
        'name': name, 'input': {'year': y, 'month': mo, 'day': d, 'hour': h, 'minute': mi, 'second': 0,
                                'latitude': lat, 'longitude': lon, 'tzMode': 'offset', 'offsetMinutes': round(tz * 60)},
        'afterSunrise': (h + mi / 60) >= drik.sunrise(jd, place)[0],
        'uchcha': r(st._uchcha_bala(sv1)), 'ojayugma': r(st._ojayugama_bala(sv1, sv9)),
        'kendradi': r(st._kendra_bala(sv1)), 'natonnata': r(st._nathonnath_bala(jd, place)),
        'tribhaga': r(st._tribhaga_bala(jd, place)), 'naisargika': r(st._naisargika_bala(jd, place)),
        'ayana': r(st._ayana_bala(jd, place)), 'dig': r(st._dig_bala(jd, place)),
        'cheshta': r(st._cheshta_bala_new(jd, place, use_epoch_table=True)), 'drik': r(st._drik_bala(jd, place)),
        'yearLord': lord(st._abdadhipathi(jd, place)), 'monthLord': lord(st._masadhipathi(jd, place)),
        'dayLord': lord(st._vaaradhipathi(jd, place)),
    })
path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shadbala_reference.json')
json.dump({'source': 'PyJHora 5.0.6, Lahiri ayanamsa', 'charts': out}, open(path, 'w'), indent=1)
print('wrote', path, len(out), 'charts')
