"""Optional local check of aggregate overlap in four published GRI survey rosters.

Usage: python3 check-panels.py 2020.pdf 2023.pdf 2024.pdf 2025.pdf
Expects the editions and appendix layout cited in evidence/forecast-check.md.
Only reads the indicated roster pages. Emits aggregate counts, no names.
"""
from collections import Counter
from pathlib import Path
import argparse
import re
import subprocess


def page(path, number):
    content = subprocess.check_output([
        'pdftotext', '-layout', '-f', str(number), '-l', str(number), str(path.resolve()), '-'
    ], stderr=subprocess.DEVNULL).decode('utf-8')
    return [line for line in content.splitlines() if line.strip()]


def roster(path, specs, expected, numbered=True):
    names = set()
    for page_number, start, stop, left, right in specs:
        for line in page(path, page_number)[start:stop]:
            if numbered and not re.match(r'^\s*\d+\s+', line):
                continue
            if not numbered and not line[:right].strip():
                continue
            name = line[left:right].strip()
            columns = re.split(r'\s{2,}', line.strip())
            if not name or len(columns) <= int(numbered) or name != columns[int(numbered)] or name in names:
                raise ValueError('Check roster layout or repeated entry on page '+str(page_number))
            names.add(name)
    if len(names) != expected:
        raise ValueError('Unexpected roster size. Check PDF edition and text extraction layout.')
    return names


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    for year in ('2020','2023','2024','2025'):
        cli.add_argument('pdf'+year, type=Path)
    args = cli.parse_args()
    a = roster(args.pdf2020, [(43,5,40,0,29),(44,2,12,0,34)], 44, False)
    d = roster(args.pdf2023, [(52,10,39,7,33),(53,1,16,7,32)], 37)
    b = roster(args.pdf2024, [(54,9,40,7,33),(55,1,11,7,32)], 32)
    c = roster(args.pdf2025, [(59,9,41,7,33)], 26)
    baseline = Counter(name for cohort in (a,b,c) for name in cohort)
    summary = [len(a & b),len(a & c),len(b & c),len(a & b & c),len(baseline),sum(baseline.values())]
    if summary != [24,21,22,20,55,102] or Counter(baseline.values()) != {1:28,2:7,3:20}:
        raise ValueError('Roster overlaps differ from those reported. Recheck source editions and extraction.')
    counts = Counter(name for cohort in (a,d,b,c) for name in cohort)
    extra = [len(a & d),len(d & b),len(d & c),len(a & d & b & c),len(counts),sum(counts.values())]
    if extra != [32,28,22,20,55,139] or Counter(counts.values()) != {1:16,2:14,3:5,4:20}:
        raise ValueError('Four-panel counts changed. Check editions and layout.')
    print('Full names in both panels for 2020/23, 2020/24, 2020/25, 2023/24, 2023/25, 2024/25:', extra[0],summary[0],summary[1],extra[1],extra[2],summary[2])
    print('All four, distinct names and total appearances:', *extra[3:])
