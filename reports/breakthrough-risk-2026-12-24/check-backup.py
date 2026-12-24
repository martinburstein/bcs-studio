"""Local recovery regression tests. All writes stay under a temporary home."""
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

sys.dont_write_bytecode = True
from restore import restore

src = Path(__file__).resolve().parent


def require(ok, note):
    if not ok:
        raise RuntimeError(note)


def files(root):
    return {f.relative_to(root): f.read_bytes() for f in root.rglob('*') if f.is_file()}


def rejected(archive, destination, reason):
    try:
        restore(archive, destination)
    except ValueError as err:
        require(reason in str(err), str(err))
    else:
        raise RuntimeError('Expected refusal for ' + reason)


with tempfile.TemporaryDirectory() as temp:
    home = Path(temp)
    work = home / 'Sample project'
    work.mkdir(mode=0o700)
    env = dict(os.environ, HOME=str(home))
    for filename in ('restore.py', 'checkpoint.py'):
        shutil.copy(src / filename, work)
    notes = work / 'Sample notes'
    notes.mkdir()
    (notes / 'Short brief.md').write_text('Test only. Two coauthors — one brief.\n')
    snapshots = home / 'Library/Application Support/BCS Studio Backups' / work.name

    def run():
        return subprocess.run([sys.executable, 'checkpoint.py'], cwd=work, env=env,
                              capture_output=True, text=True)

    def make():
        result = run()
        require(result.returncode == 0, result.stderr)
        return sorted(snapshots.glob('*.zip'))[-1]

    first = make()
    original = files(snapshots)
    require(len(original) == 2, 'Expected a ZIP and a receipt')
    for invalid in ['sample\\document.md', '.internal', 'BACKUP-SHA256']:
        test = work / invalid
        test.write_text('Sample')
        require(run().returncode != 0, 'Unexpected acceptance of ' + invalid)
        require(files(snapshots) == original, 'A refused name changed existing snapshots')
        test.unlink()

    (work / 'Revision.md').write_text('Second snapshot.')
    second = make()
    require(first != second and len(files(snapshots)) == 4, 'Prior pair was lost')
    require(all((snapshots / k).read_bytes() == v for k, v in original.items()),
            'Previous backup changed')
    dest = home / 'Copy'
    restore(second, dest)
    require(files(dest) == files(work), 'Contents of restored copy differ')
    rejected(first, dest, 'destination must be new')
    require(files(dest) == files(work), 'Existing copy changed')
    bad = home / second.name
    shutil.copy(second, bad)
    rejected(bad, home / 'Absent', 'receipt missing')
    shutil.copy(second.with_suffix('.sha256'), bad.with_suffix('.sha256'))
    with bad.open('ab') as f:
        f.write(b'changed')
    rejected(bad, home / 'Absent', 'digest mismatch')
    require(not (home / 'Absent').exists(), 'An unverified copy was published')
print('Two snapshots restored or verified. Name, destination, receipt and changed-file checks passed.')
