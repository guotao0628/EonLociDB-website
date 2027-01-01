"""Run on Windows with Python 3.10+ against a release build of the pinned checkout."""
import hashlib
import ctypes as ct
import json
import os
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from time import perf_counter_ns

site = Path(__file__).resolve().parents[1]
repo = Path(sys.argv[1]).resolve()
exe = repo / 'target/release/eonloci-cli.exe'
release = json.loads((site / 'src/release.json').read_text())
commit = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=repo, text=True).strip()
assert commit == release['databaseCommit']
out = site / 'public/evidence' / release['databaseVersion']
out.mkdir(parents=True, exist_ok=True)
query = json.loads((repo / 'fixtures/rain/query.json').read_text())
sql, params = [line.split("'")[1] for line in (repo / 'docs/P0_PREVIEW.md').read_text('utf8').splitlines() if line.startswith(('$sql = ', '$params = '))]
data = dict(commit=commit, cliVersion=release["databaseVersion"], cliSha256=hashlib.sha256(exe.read_bytes()).hexdigest(), query=query, sql=sql, params=params, rounds=[], cases=[], plans={})

class Counters(ct.Structure):
    _fields_ = [('size', ct.c_uint32), ('faults', ct.c_uint32), ('peak', ct.c_size_t), ('rest', ct.c_size_t * 7)]

def run(*args, db=None, metric=None):
    start = perf_counter_ns()
    proc = subprocess.Popen([exe, '--db', db or base/'live', *args], cwd=repo, stdout=subprocess.PIPE)
    raw = proc.communicate()[0]
    elapsed = (perf_counter_ns() - start) / 1e6
    if proc.returncode:
        raise RuntimeError(args)
    if metric:
        mem = Counters()
        if not ct.windll.psapi.GetProcessMemoryInfo(ct.c_void_p(int(proc._handle)), ct.byref(mem), ct.sizeof(mem)):
            raise ct.WinError()
        sample[metric] = dict(ms=round(elapsed, 3), peakBytes=mem.peak)
    return json.loads(raw) if raw.strip().startswith((b'{', b'[')) else raw.decode().strip()

for i in range(7):
    with TemporaryDirectory() as tmp:
        base = Path(tmp)
        sample = {}
        run('init')
        run('import', 'fixtures/rain', '--dry-run')
        batch = run('import', 'fixtures/rain', metric='import')
        v = batch['version_id']
        published = run('publish', v, metric='publish')
        sample['publish'].update({k: published[k] for k in ('wal_bytes','data_bytes_written')})
        result = run('query', 'fixtures/rain/query.json', metric='query')
        rid = result['receipt_id']
        run('verify', rid)
        run('backup', base/'backup', metric='backup')
        run('restore', base/'restored', db=base/'backup', metric='restore')
        run('doctor', db=base/'restored')
        run('verify', rid, db=base/'restored')
        data['rounds'].append(sample)
        print(i+1,flush=True)
        if i:
            continue
        data['rows'] = result['rows']
        data['pixel'] = run('sample', v, '110.025', '30.075')
        for ext, command in [('png','map'),('geojson','geojson')]:
            file = 'rain.'+ext
            run(command, 'fixtures/rain/query.json', base/file)
            (out/file).write_bytes((base/file).read_bytes())
        for plan in ['scan','space','time','both']:
            r = run('query','fixtures/rain/query.json','--plan',plan)
            assert r['rows'] == result['rows'] and r['digest'] == result['digest']
            data['plans'][plan] = dict(r['stats'], digest=r['digest'])
        data['sqlRows'] = run('sql', sql, params)['rows']
        for h in [12,16]:
            for east in [4,5,9,10,11]:
                for mm in [0,29,30,32,46]:
                    q = json.loads(json.dumps(query))
                    q['area']['bbox'][2] = (11000+east)/100
                    q['filter']['value'] = mm
                    for key, hour in [('from',h), ('until',h+1)]:
                        q['time'][key] = f'2026-01-01T{hour}:00:00+08:00'
                    (base/'query.json').write_text(json.dumps(q))
                    rows = run('query',base/'query.json')['rows']
                    data['cases'].append([h,east,mm,sorted(x['station_id'] for x in rows)])
        print(data['pixel'],data['sqlRows'],flush=True)
(site/'src/data/measurements.json').write_text(json.dumps(data,indent=2)+'\n')
