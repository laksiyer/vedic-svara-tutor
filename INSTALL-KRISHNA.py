"""Font-only patch. Python 3; no dependencies. Uses the user's own font archive."""
from pathlib import Path
from zipfile import ZipFile
import argparse, re, shutil, tempfile

FACE = '''/* Krishna Sanskrit Project; SIL OFL 1.1. See fonts/OFL.txt.
   Restricted to Sanskrit script so the existing Latin typography is retained. */
@font-face {
  font-family: 'Krishna Sanskrit';
  src: url('./fonts/KrishnaSanskrit-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  ascent-override: 108.69%;
  descent-override: 50.05%;
  line-gap-override: 0%;
  unicode-range: U+0900-097F, U+1CD0-1CFF, U+A8E0-A8FF, U+200C-200D, U+25CC;
}
:root {
  --vedic-font-prefix: 'Krishna Sanskrit',;
  --vedic-font-sanskrit: var(--vedic-font-prefix) 'Nirmala UI', 'Noto Sans Devanagari', 'Mangal', sans-serif;
  --vedic-font-serif: var(--vedic-font-prefix) Georgia, 'Times New Roman', serif;
  --vedic-font-ui: var(--vedic-font-prefix) Inter, Avenir, Helvetica, Arial, sans-serif;
}
/* Optional CSS-only comparison: set data-vedic-font="legacy" on <html>. */
:root[data-vedic-font="legacy"] { --vedic-font-prefix: ; }
/* Preserve the old inline mnemonic styling while switching its font only. */
[lang="sa"][style*="Nirmala UI"] { font-family: var(--vedic-font-sanskrit) !important; }
/* To restore the old font permanently, remove the Krishna Sanskrit prefix above:
   --vedic-font-prefix: ; */
'''
STACKS = [
 (r"(['\"]?)Nirmala UI\1\s*,\s*(['\"]?)Noto Sans Devanagari\2\s*,\s*(['\"]?)Mangal\3\s*,\s*sans-serif",'sanskrit'),
 (r"Georgia\s*,\s*(['\"]?)Times New Roman\1\s*,\s*serif",'serif'),
 (r"Inter\s*,\s*Avenir\s*,\s*Helvetica\s*,\s*Arial\s*,\s*sans-serif",'ui'),
]

def patch_css(s):
    count=0
    for pattern, name in STACKS:
        # Stack patterns use backreferences; use a lookbehind-free callback on declarations.
        def replace(m):
            nonlocal count
            val=m.group(2)
            if re.fullmatch(pattern,val.strip()):
                count+=1
                return m.group(1)+'var(--vedic-font-'+name+')'+val[len(val.rstrip()):]
            return m.group(0)
        s=re.sub(r'(font-family\s*:\s*)([^;{}!]+)',replace,s)
    return s,count

def main():
    parser=argparse.ArgumentParser(); parser.add_argument('--repo'); parser.add_argument('--archive'); args=parser.parse_args()
    repo=Path((args.repo or input(r'Repository [F:\github\vedic-svara-tutor]: ') or r'F:\github\vedic-svara-tutor').strip('" '))
    archive=Path((args.archive or input('Path to your original KrishnaSanskrit.zip (drag file here): ')).strip('" '))
    src=repo/'website'/'src'
    if not (src/'App.css').is_file() or not (src/'index.css').is_file(): raise SystemExit('Expected website/src/App.css and index.css not found. No changes made.')
    with ZipFile(archive) as z:
        font=z.read('KrishnaSanskrit/web/KrishnaSanskrit-Regular.woff2'); licence=z.read('KrishnaSanskrit/OFL.txt')
    if font[:4]!=b'wOF2' or b'SIL OPEN FONT LICENSE' not in licence.upper(): raise SystemExit('Unexpected archive contents; no changes made.')
    changes={}; total=0
    for p in sorted(src.rglob('*.css')):
        if p.name=='krishna-sanskrit.css': continue
        old=p.read_bytes(); s=old.decode('utf-8-sig'); new,n=patch_css(s); total+=n
        if p==src/'App.css' and './krishna-sanskrit.css' not in new:
            newline='\r\n' if '\r\n' in s else '\n'; new='@import "./krishna-sanskrit.css";'+newline+newline+new
        if new!=s: changes[p]=(b'\xef\xbb\xbf' if old.startswith(b'\xef\xbb\xbf') else b'')+new.encode('utf-8')
    if not total and not any('var(--vedic-font-' in p.read_text(encoding='utf-8-sig') for p in src.rglob('*.css')):
        raise SystemExit('No recognized font stacks found; no changes made.')
    for p,data in [(src/'krishna-sanskrit.css',FACE.encode()),(src/'fonts'/'KrishnaSanskrit-Regular.woff2',font),(src/'fonts'/'OFL.txt',licence)]:
        if p.exists() and p.read_bytes()!=data: raise SystemExit(f'Existing different asset {p}; no changes made to avoid overwriting.')
        if not p.exists(): changes[p]=data
    backup=Path(tempfile.mkdtemp(prefix='vedic-font-backup-'))
    for p in changes:
        if p.exists():
            dest=backup/p.relative_to(repo); dest.parent.mkdir(parents=True,exist_ok=True); shutil.copy2(p,dest)
    try:
        for p,data in changes.items(): p.parent.mkdir(parents=True,exist_ok=True); p.write_bytes(data); print('Updated:',p.relative_to(repo))
    except Exception:
        for p in changes:
            b=backup/p.relative_to(repo)
            if b.exists(): shutil.copy2(b,p)
            elif p.exists(): p.unlink()
        raise
    print(f'Changed {total} existing font declarations. Backup outside repository: {backup}')
    print('No TSX, TS, text or dataset files changed. Review GitHub Desktop diff before committing.')
if __name__=='__main__': main()
