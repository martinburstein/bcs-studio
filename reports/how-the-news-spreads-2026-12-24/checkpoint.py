"""Create a private local snapshot and verify an actual temporary restore."""
from datetime import datetime, timezone
import hashlib, os, sys, tempfile, zipfile
from pathlib import Path

sys.dont_write_bytecode = True
from restore import restore, validate_name, MANIFEST

os.umask(0o077)
source = Path(__file__).resolve().parent
out = Path.home() / 'Library' / 'Application Support' / 'BCS Studio Backups' / source.name
out.mkdir(mode=0o700, parents=True, exist_ok=True)
if out.is_symlink() or out.stat().st_mode & 0o077:
    raise ValueError('Backup directory is not private')
def files(base):
    result = {}
    for f in sorted(base.rglob('*')):
        if f.is_symlink():
            raise ValueError('Unexpected link')
        if f.is_dir() or f.name == '.DS_Store':
            continue
        name = f.relative_to(base).as_posix()
        validate_name(name)
        if not f.is_file() or name == MANIFEST:
            raise ValueError(name)
        result[name] = hashlib.sha256(f.read_bytes()).hexdigest()
    return result
record = files(source)
manifest = ''.join(f'{digest}  {name}\n' for name, digest in record.items())
stamp = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%S.%fZ')
archive = out / (stamp + '.zip')
with tempfile.TemporaryDirectory(dir=out) as temp:
    temp = Path(temp)
    dest = temp / archive.name
    with zipfile.ZipFile(dest, 'x', compression=zipfile.ZIP_DEFLATED) as z:
        for name in record:
            z.write(source / name, name)
        z.writestr(MANIFEST, manifest)
    digest = hashlib.sha256(dest.read_bytes()).hexdigest()
    receipt = dest.with_suffix('.sha256')
    with receipt.open('x') as note:
        note.write(f'{digest}  {archive.name}\n')
        note.flush()
        os.fsync(note.fileno())
    with dest.open('rb') as stream:
        os.fsync(stream.fileno())

    # Verify with the recovery program itself before publishing either file.
    restored = temp / 'restore'
    count = restore(dest, restored)
    if count != len(record) or files(restored) != record or files(source) != record:
        raise ValueError('Source or restored bytes changed')
    # Recovery selects the latest ZIP. Expose it last so that its receipt is ready.
    # Exclusive links leave earlier snapshots untouched, even on name collision.
    os.link(receipt, out / receipt.name)
    os.link(dest, archive)
    if restore(archive) != count:
        raise ValueError('Published snapshot count changed')
print(f'Validated {len(record)} restored files in {archive}')
