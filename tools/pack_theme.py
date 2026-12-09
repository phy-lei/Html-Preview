"""Zip a Shopify theme folder so it can be uploaded in Online Store > Themes > Add theme > Upload zip.
Usage: python tools/pack_theme.py <theme_dir> [<out.zip>]
Paths inside the zip use forward slashes; dev-only dotfiles are left out."""
import os
import sys
import zipfile

SKIP_ROOT = {'.shopifyignore', '.theme-check.yml', '.prettierrc.json', '.gitignore'}
SKIP_DIRS = {'.git', '.github', 'node_modules'}


def pack(root, out):
    count = 0
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for folder, dirs, files in os.walk(root):
            dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
            for name in files:
                if folder == root and name in SKIP_ROOT:
                    continue
                full = os.path.join(folder, name)
                z.write(full, os.path.relpath(full, root).replace('\\', '/'))
                count += 1
    return count


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    root = os.path.abspath(sys.argv[1])
    out = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else root.rstrip('\\/') + '.zip'
    if not os.path.isdir(root):
        sys.exit('Theme folder not found: ' + root)
    if os.path.exists(out):
        os.remove(out)
    count = pack(root, out)
    with zipfile.ZipFile(out) as z:
        names = z.namelist()
    print('files:', count)
    print('size KB:', round(os.path.getsize(out) / 1024))
    print('top-level:', sorted({n.split('/')[0] for n in names}))
    print('backslash paths:', any('\\' in n for n in names))
    print('out:', out)


if __name__ == '__main__':
    main()
