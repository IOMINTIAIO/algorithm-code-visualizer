"""index.html 만들기: src/template.html 에 알고리즘 정의 · 교재 코드 · 설명 데이터를 끼워 넣는다.

  python tools/build.py        →  ./index.html
"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'src'

def main():
    html = (SRC / 'template.html').read_text(encoding='utf-8')
    algos = '\n'.join(p.read_text(encoding='utf-8') for p in sorted((SRC / 'algorithms').glob('*.js')))
    code = json.loads((SRC / 'data' / 'textbook_code.json').read_text(encoding='utf-8'))
    notes = json.loads((SRC / 'data' / 'notes.json').read_text(encoding='utf-8'))
    for key, val in [('__MID__', algos),
                     ('__EXTRA__', json.dumps(notes, ensure_ascii=False)),
                     ('__MODE__', 'prof'),
                     ('__TITLE__', '알고리즘 교재 코드 시각화'),
                     ('__SUB__', '교안 1~6장 · 한 줄씩 실행'),
                     ('__CODE__', json.dumps(code, ensure_ascii=False))]:
        assert key in html, key
        html = html.replace(key, val)
    (ROOT / 'index.html').write_text(html, encoding='utf-8')
    print(f'index.html  {len(html.encode()):,} bytes')

if __name__ == '__main__':
    main()
