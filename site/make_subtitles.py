"""Generate assets/js/subtitles.js from edulab SRT files (compact cue arrays)."""
import json, re
from pathlib import Path
from lessons import LESSONS

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'js' / 'subtitles.js'

def ts(s):
    h, m, rest = s.split(':')
    sec, ms = rest.split(',')
    return round(int(h)*3600 + int(m)*60 + int(sec) + int(ms)/1000, 3)

def parse_srt(path):
    cues = []
    for block in re.split(r'\r?\n\r?\n', path.read_text(encoding='utf-8').strip()):
        lines = [l for l in block.splitlines() if l.strip()]
        if len(lines) < 3 or '-->' not in lines[1]: continue
        a, b = [ts(x.strip()) for x in lines[1].split('-->')]
        text = ' '.join(l.strip() for l in lines[2:])
        cues.append([a, b, text])
    return cues

def main():
    bank = {}
    for d in sorted((ROOT / 'edulab-rebuild').glob('*/subtitles.srt')):
        cues = parse_srt(d)
        if cues: bank[d.parent.name] = cues
    for p in sorted((ROOT / 'edulab-handdrawn').glob('*-handdrawn.srt')):
        lid = p.name.replace('-handdrawn.srt', '')
        if lid in bank: continue
        cues = parse_srt(p)
        if cues: bank[lid] = cues
    valid = {l['id'] for l in LESSONS}
    bank = {k: v for k, v in bank.items() if k in valid}
    OUT.write_text('/* 数益坊 · 逐句字幕（由 edulab SRT 生成，仅覆盖已导出字幕的课时） */\n'
                   'window.MATH_SUBTITLES = ' + json.dumps(bank, ensure_ascii=False, separators=(',', ':')) + ';\n',
                   encoding='utf-8', newline='\n')
    print(f'[OK] subtitles.js: {len(bank)} lessons')

if __name__ == '__main__':
    main()
