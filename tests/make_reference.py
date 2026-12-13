"""Generate reference values from Swiss Ephemeris (pyswisseph) for the test suite.

Swiss Ephemeris is used ONLY as an independent check here; it is not shipped with the app
(its licence is AGPL / commercial). Without ephemeris files it uses the Moshier theory,
accurate to about 1 arcsecond for planets.

Run:  python tests/make_reference.py   (writes tests/reference.json)
"""
import json
import os
import swisseph as swe

CASES = [
    # name, UT (y, m, d, hour-decimal), lat, lon, offset minutes (for the app input)
    ("J2000 Delhi", (2000, 1, 1, 12.0), 28.6139, 77.2090, 330),
    ("Mumbai 1990", (1990, 6, 15, 0.0), 19.0760, 72.8777, 330),
    ("Ujjain 1956", (1956, 3, 21, 0.0), 23.1765, 75.7885, 330),
    ("Bengaluru 2026", (2026, 12, 13, 4.5), 12.9716, 77.5946, 330),
    ("New York 1985", (1985, 11, 21, 4.75), 40.7128, -74.0060, -300),
    ("Sydney 2010", (2010, 3, 15, 3.3333333333), -33.8688, 151.2093, 660),
    ("London 1920", (1920, 7, 4, 9.25), 51.5074, -0.1278, 60),
]

BODIES = {"Su": swe.SUN, "Mo": swe.MOON, "Ma": swe.MARS, "Me": swe.MERCURY,
          "Ju": swe.JUPITER, "Ve": swe.VENUS, "Sa": swe.SATURN}
MODES = {"lahiri": swe.SIDM_LAHIRI, "kp": swe.SIDM_KRISHNAMURTI,
         "raman": swe.SIDM_RAMAN, "truechitra": swe.SIDM_TRUE_CITRA}

out = []
for name, (y, m, d, h), lat, lon, off in CASES:
    jd = swe.julday(y, m, d, h)
    case = {"name": name, "ut": [y, m, d, h], "lat": lat, "lon": lon, "offset": off, "jd": jd, "modes": {}}
    for mkey, mode in MODES.items():
        swe.set_sid_mode(mode)
        flags = swe.FLG_MOSEPH | swe.FLG_SIDEREAL | swe.FLG_SPEED
        r = {}
        for k, b in BODIES.items():
            r[k] = swe.calc_ut(jd, b, flags)[0][0]
        r["Ra_mean"] = swe.calc_ut(jd, swe.MEAN_NODE, flags)[0][0]
        r["Ra_true"] = swe.calc_ut(jd, swe.TRUE_NODE, flags)[0][0]
        cusps, ascmc = swe.houses_ex(jd, lat, lon, b"W", swe.FLG_SIDEREAL)
        r["As"] = ascmc[0]
        r["MC"] = ascmc[1]
        r["ayanamsa"] = swe.get_ayanamsa_ut(jd)
        case["modes"][mkey] = r
    out.append(case)

path = os.path.join(os.path.dirname(__file__), "reference.json")
with open(path, "w") as f:
    json.dump(out, f, indent=1)
print(f"wrote {len(out)} cases to {path} (Swiss Ephemeris {swe.version})")
