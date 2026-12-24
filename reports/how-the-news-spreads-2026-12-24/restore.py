"""Verify a local Studio snapshot and optionally restore to a new directory."""
import argparse
import hashlib
import os
from pathlib import Path
import stat
import tempfile
import unicodedata
import zipfile

os.umask(0o077)
MANIFEST = 'BACKUP-SHA256'


def check(ok, message):
    if not ok:
        raise ValueError(message)


def validate_name(name):
    check(all(part and not part.startswith('.') for part in name.split('/')), 'Unsafe path')
    check(all(ord(c) >= 32 and c not in ':\\' for c in name), 'Invalid filename')


def restore(archive, destination=None):
    receipt = archive.with_suffix('.sha256')
    check(archive.suffix == '.zip' and archive.is_file() and not archive.is_symlink(), 'Expected a local ZIP file')
    check(receipt.is_file() and not receipt.is_symlink(), 'Matching receipt missing')
    if destination is not None:
        check(not os.path.lexists(destination), 'Restore destination must be new')
        check(destination.parent.is_dir(), 'Choose an existing parent directory')
    with archive.open('rb') as source:
        digest = hashlib.sha256()
        for block in iter(lambda: source.read(1024 * 1024), b''):
            digest.update(block)
        check(receipt.read_text() == f'{digest.hexdigest()}  {archive.name}\n', 'Archive digest mismatch')
        source.seek(0)
        with zipfile.ZipFile(source) as z:
            entries = z.infolist()
            seen = set()
            for item in entries:
                name = item.filename
                validate_name(name)
                folded = unicodedata.normalize('NFC', name).casefold()
                check(folded not in seen, 'Duplicate path')
                seen.add(folded)
                check(not item.is_dir() and stat.S_IFMT(item.external_attr >> 16) in (0, stat.S_IFREG), 'Unexpected file type')
            expected = {}
            for line in z.read(MANIFEST).decode().splitlines():
                value, sep, name = line.partition('  ')
                check(sep and name != MANIFEST and name not in expected, 'Invalid manifest')
                expected[name] = value
            check(expected and set(expected) | {MANIFEST} == set(z.namelist()), 'Manifest file list mismatch')
            check(z.testzip() is None, 'Archive integrity check failed')
            with tempfile.TemporaryDirectory(dir=destination.parent if destination else None) as temp:
                stage = Path(temp) / 'work'
                stage.mkdir()
                for name, expected_digest in expected.items():
                    target = stage / name
                    target.parent.mkdir(parents=True, exist_ok=True)
                    with target.open('xb') as out:
                        out.write(z.read(name))
                    check(hashlib.sha256(target.read_bytes()).hexdigest() == expected_digest, 'Restored file mismatch')
                if destination is not None:
                    # Publish only to a directory created exclusively for this restore.
                    destination.mkdir(mode=0o700)
                    for child in stage.iterdir():
                        child.rename(destination / child.name)
            return len(expected)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('archive', type=Path)
    parser.add_argument('new_directory', type=Path, nargs='?', help='Omit to verify in a temporary directory only')
    args = parser.parse_args()
    n = restore(args.archive, args.new_directory)
    print(f'Verified {n} restored files in {args.new_directory or "a private temporary directory"}')
