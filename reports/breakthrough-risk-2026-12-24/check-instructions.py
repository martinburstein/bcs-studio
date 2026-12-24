"""Rehearse both printed recovery paths using only a trusted recent pair and its instructions."""
from pathlib import Path
from tempfile import TemporaryDirectory
import os, shutil, subprocess

os.umask(0o077)
source = Path(__file__).resolve().parent
relative = Path('Library/Application Support/BCS Studio Backups') / source.name
backups = Path.home() / relative
archive = sorted(backups.glob('*.zip'))[-1]
receipt = archive.with_suffix('.sha256')
guide = backups / 'RECOVERY.txt'


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def contents(base):
    return {f.relative_to(base): f.read_bytes() for f in base.rglob('*')
            if f.is_file() and f.name != '.DS_Store'}


require(guide.read_bytes() == (source / guide.name).read_bytes(), 'Check external instructions')
for task in ['TERMINAL', 'READER']:
    with TemporaryDirectory() as d:
        home = Path(d)
        desktop = home / 'Desktop'
        desktop.mkdir()
        staging = home / relative
        staging.mkdir(parents=True)
        for item in (archive, receipt, guide):
            require(item.is_file() and not item.is_symlink(), 'Missing or linked file')
            shutil.copy(item, staging)
        copy = staging / archive.name
        note = staging / receipt.name
        text = (staging / guide.name).read_text()
        script = text.split(f'----- BEGIN {task} -----')[1].split(f'----- END {task} -----')[0]
        env = {'HOME': str(home), 'PATH': '/usr/bin:/bin:/usr/sbin:/sbin'}
        if task == 'READER':
            require('python' not in script.lower(), 'Reader has Python dependency')

        def run():
            return subprocess.run(['/bin/zsh', '-f', '-c', script], env=env, cwd=home,
                                  text=True, capture_output=True, timeout=60)

        result = run()
        require(result.returncode == 0 and 'Verified' in result.stdout, result.stderr)
        output, = desktop.iterdir()
        reader = output / ('Review.html' if task == 'READER' else source.name + '/Review.html')
        require(str(reader) in result.stdout, 'Check displayed path')
        require(reader.read_bytes() == (source / 'Review.html').read_bytes(), 'Reader mismatch')
        if task == 'TERMINAL':
            require(contents(reader.parent) == contents(source), 'File list or content mismatch')
        original = contents(desktop)
        with copy.open('ab') as f:
            f.write(b'X')
        require(run().returncode != 0, 'Changed archive accepted')
        shutil.copy(archive, copy)
        note.write_text('incomplete')
        require(run().returncode != 0, 'Invalid receipt accepted')
        note.unlink()
        require(run().returncode != 0, 'Absent receipt accepted')
        require(list(desktop.iterdir()) == [output] and contents(desktop) == original,
                'A rejected pair changed a recovered copy')
        print(task, 'matched. Changed ZIP and invalid or absent receipt refused.')
