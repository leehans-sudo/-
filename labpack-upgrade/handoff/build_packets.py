#!/usr/bin/env python3
"""CHATGPT-PROMPTS.md의 단계별 지시문에 code/ 파일 내용을 직접 끼워 넣어
'붙여넣기 한 번이면 끝나는' 전달 묶음(packet)을 만든다.
사용: python3 build_packets.py <labpack-upgrade 폴더> <raw 링크 기본주소>"""
import re, sys, pathlib
root = pathlib.Path(sys.argv[1]); raw = sys.argv[2].rstrip('/')
src = (root/'docs/CHATGPT-PROMPTS.md').read_text(encoding='utf-8')
out = root/'handoff/packets'; out.mkdir(parents=True, exist_ok=True)
rules = re.search(r'## 0\..*?```\n(.*?)```', src, re.S).group(1).strip()
# '## N.' 섹션별로 첫 코드블록(3단계는 (A)안)을 지시문으로 사용
secs = re.split(r'\n## (?=\d\.)', src)[1:]
def inline(m):
    name = m.group(1).split()[0]
    f = root/name
    body = f.read_text(encoding='utf-8').rstrip()
    lang = f.suffix.lstrip('.') or 'text'
    return f"\n----- 파일 시작: {name} ({m.group(1)}) -----\n```{lang}\n{body}\n```\n----- 파일 끝 -----\n"
index = []
for s in secs:
    num = s.split('.')[0]
    if num == '0': continue
    title = s.split('\n')[0].split('.',1)[1].strip()
    blk = re.search(r'```\n(.*?)```', s, re.S).group(1).strip()
    blk = re.sub(r'\[코드 붙여넣기: ([^\]]+)\]', inline, blk)
    text = (f"# LAB PACK 사이트 작업 {num}단계 — {title}\n\n"
            f"## 공통 규칙 (모든 단계에 적용)\n{rules}\n\n"
            f"## 이번 단계 지시\n{blk}\n\n"
            "## 끝나면\n바꾼 부분 목록과 미리보기 링크만 알려 줘. 게시(발행)는 내가 확인한 뒤에 직접 할게. 이번 단계 외의 다른 단계는 하지 마.\n")
    p = out/f"step-{int(num):02d}.md"; p.write_text(text, encoding='utf-8')
    index.append((num, title, p.name, len(text)))
lines = ["# LAB PACK → ChatGPT 전달 목록", "", "ChatGPT에 보낼 한 줄: `아래 주소의 지시를 읽고 그 단계만 그대로 해 줘. 게시는 하지 마: <주소>`", ""]
for n,t,f,l in index:
    lines.append(f"- {n}단계 {t}: {raw}/{f}  ({l:,}자)")
(out/'INDEX.md').write_text('\n'.join(lines)+'\n', encoding='utf-8')
print('\n'.join(lines))
