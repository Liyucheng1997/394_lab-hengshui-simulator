"""本地 F5-TTS 批量生成游戏语音（只用 f5_tts 自带示例音色），输出 mp3 → dist/voice.js(base64)"""
import sys, os, base64, json, subprocess
from pathlib import Path
SRC = Path(sys.argv[1]); HERE = Path(__file__).resolve().parent; OUT = HERE / 'out'; OUT.mkdir(exist_ok=True)
sys.path.insert(0, str(SRC))
if sys.argv[2] == 'gen':
    from src import tts_f5 as t
    import soundfile as sf
M, D, F = '浑厚男声', '沉稳男声', '温柔女声'
L = {
 'pa_wake': (F, '同学们，起床时间到了。请抓紧时间，整理内务，到操场集合。', 1.0),
 'pa_exam': (F, '考试开始，请考生开始答题。', 1.0), 'pa_exam15': (F, '离考试结束，还有十五分钟。', 1.0), 'pa_end': (F, '考试结束，请考生立即停止答题。', 1.0),
 'pa_lights': (F, '熄灯时间到。请同学们，立即停止一切活动。', 1.0), 'pa_eat': (F, '请同学们安静就餐，吃完即走。', 1.0),
 'han_time': (M, '从今天起，你们的时间，就是分数。', 1.0), 'han_watch': (M, '第六排那个同学，你干什么呢？', 1.1), 'han_sleep': (M, '困了的，自己站到后面去。', 1.0), 'han_up': (M, '把头抬起来，看黑板！', 1.05),
 'han_call': (M, '这道题，你来回答。', 1.0), 'han_good': (M, '不错，坐下。', 1.0), 'han_bad': (M, '坐下。这道题，我讲过三遍。', 1.0), 'han_late': (M, '你看看现在几点了？', 1.0),
 'han_100': (M, '同学们，还有一百天。', .95), 'han_last': (M, '今天晚上，不讲题了。同学们，辛苦了。', .92), 'han_paper': (M, '把卷子拿出来，开始自习。', 1.0), 'han_quiet': (M, '安静！都给我安静！', 1.0),
 'dean_run': (D, '走廊里不许跑！哪个班的？', 1.1), 'dean_cut': (D, '姓名，班级，扣一分。', 1.0), 'dean_oath': (D, '全体起立！举起右手！跟我宣誓！', 1.0),
 'mat_light': (F, '谁的手电？关了！', 1.15), 'mat_sleep': (F, '都躺好，不许说话。', 1.05),
 'mom1': (F, '喂？吃饭了没有？', .95), 'mom2': (F, '家里都好，你别惦记。', .9), 'mom3': (F, '累了，就跟妈说。', .88),
}
CH = {'c1234': '一！二！三！四！', 'c_a': '奋战三年，无悔青春！', 'c_b': '破釜沉舟，百炼成钢！', 'c_c': '高三七班，永争第一！', 'c_o1': '百日冲刺，决战高考！', 'c_o2': '不负父母，不负青春！', 'c_o3': '乘风破浪，金榜题名！', 'c_win': '我们必胜！',
 'r_1': '大江东去，浪淘尽，千古风流人物。故垒西边，人道是，三国周郎赤壁。', 'r_2': '噫吁嚱，危乎高哉！蜀道之难，难于上青天！', 'r_3': '老师强调，非谓语动词，做题先找主语。'}
for k, v in CH.items():
    for i, s in enumerate([M, D, F]): L[f'{k}_{i}'] = (s, v, .34 if k == 'c1234' else .45 if k == 'c_win' else .52 if k[0] == 'c' else .8)
SEEDS = lambda k: [7] if k[0] == 'r' else [7, 11, 23, 42, 5]
import difflib, re
if sys.argv[2] == 'gen': # 第一步：每句多个版本（GPU）
    m = t._get_model(); refs = {}
    for n in (M, D, F): t.config.TTS_VOICE = n; refs[n] = t._resolve_voice()
    for k, (v, text, sp) in L.items():
        if k[:2] not in ('c1', 'c_', 'r_'): sp *= .64 if len(text) > 8 else .52
        for seed in SEEDS(k):
            w, f = OUT / f'{k}@{seed}.wav', OUT / f'{k}@{seed}.mp3'
            if f.exists(): continue
            wav, sr, _ = m.infer(ref_file=refs[v][0], ref_text=refs[v][1], gen_text=text, speed=sp, remove_silence=True, seed=seed, show_info=lambda *a: None, progress=None)
            sf.write(w, wav, sr); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(w), '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-16', '-ac', '1', '-ar', '24000', '-b:a', '40k', str(f)], check=True); w.unlink()
    print('GEN DONE')
else: # 第二步：转写打分（CPU，并行），挑拼音最像的
    from pypinyin import lazy_pinyin
    from concurrent.futures import ThreadPoolExecutor
    from faster_whisper import WhisperModel
    W = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=3, num_workers=5); CN = dict(zip('0123456789', '零一二三四五六七八九'))
    norm = lambda x: lazy_pinyin(re.sub(r'[^\u4e00-\u9fff]', '', ''.join(CN.get(c, c) for c in x.replace('100', '一百').replace('15', '十五'))))
    def score(a):
        k, seed = a; f = OUT / f'{k}@{seed}.mp3'
        if k[0] == 'r': return k, 1, f, ''
        tx = ''.join(q.text for q in W.transcribe(str(f), language='zh', beam_size=1, initial_prompt='简体中文。')[0]); x, y = norm(L[k][1]), norm(tx); return k, difflib.SequenceMatcher(None, x, y).ratio() - (.25 if x[:1] != y[:1] else 0), f, tx
    best = {}
    with ThreadPoolExecutor(5) as e:
        for k, q, f, tx in e.map(score, [(k, s) for k in L for s in SEEDS(k)]):
            if k not in best or q > best[k][0]: best[k] = (q, f, tx)
    def trim(k, f): # 开头多出的音节：按词级时间戳裁掉
        a = norm(L[k][1])[:2]; ws = [w for s in W.transcribe(str(f), language='zh', word_timestamps=True, initial_prompt='简体中文。')[0] for w in s.words]; cs = [(p, w.start + (w.end - w.start) * i / max(1, len(norm(w.word)))) for w in ws for i, p in enumerate(norm(w.word))]
        for i in range(1, min(4, len(cs) - 1)):
            if cs[i][0] == a[0]:
                o = f.with_suffix('.cut.mp3'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{max(0, cs[i][1] - .03):.3f}', '-i', str(f), '-af', 'afade=t=in:d=0.03', '-ac', '1', '-b:a', '40k', str(o)], check=True); print('裁剪', k, round(cs[i][1], 2)); return o
        return f
    for k, (q, f, tx) in list(best.items()):
        if k[:2] == 'pa' or (k[0] == 'c' and q < .8): best[k] = (q, trim(k, f), tx)
    for k, (q, f, tx) in best.items(): print(f'{k}\t{q:.2f}\t{L[k][1]}\t{tx}')
    (HERE.parent.parent / 'dist' / 'voice.js').write_text('window.HS_VOICE=' + json.dumps({k: base64.b64encode(f.read_bytes()).decode() for k, (q, f, _) in best.items()}) + ';', encoding='utf8'); print('DONE', len(best))
