import sys, re, ast
from pathlib import Path
from faster_whisper import WhisperModel
src = Path(__file__).with_name('gen.py').read_text(encoding='utf8'); T = dict(re.findall(r"'(\w+)': \([MDF], '([^']+)'", src)); C = dict(re.findall(r"'(c\w+|r_\d)': '([^']+)'", src))
from concurrent.futures import ThreadPoolExecutor
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=3, num_workers=4)
def f(p):
    k = p.stem; want = T.get(k) or C.get(k[:-2]); s, i = m.transcribe(str(p), language='zh', beam_size=1, initial_prompt='简体中文。'); return f"{k}\t{i.duration:.1f}s\t{want}\t{''.join(x.text for x in s)}"
with ThreadPoolExecutor(4) as e:
    for r in e.map(f, sorted(Path(__file__).with_name('out').glob('*.mp3'))): print(r, flush=True)
