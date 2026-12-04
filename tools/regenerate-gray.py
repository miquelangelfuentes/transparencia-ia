"""Regenerate the MMM gray assets and embedded icons from the canonical SVGs."""
from pathlib import Path
import base64
import re
import cairosvg
from PIL import Image
from pypdf import PdfReader, PdfWriter

root = Path(__file__).resolve().parents[1]
folder = root / 'mmmlabels/MMMLABELS-color-gray'
names = ('manmade', 'handyman', 'cyborg', 'piggybacker', 'lazyprompter')
embedded = []
for name in names:
    stem = name + '-color-gray'
    source = folder / 'svg/big' / (stem + '.svg')
    svg = source.read_text()
    assert '#505050' in svg and '#a3a3a3' not in svg.lower()
    for size in (32, 64, 128, 256, 512):
        sized = folder / f'svg/{size}px' / (stem + '.svg')
        assert sized.read_text().replace(f' width="{size}" height="{size}"', '', 1) == svg
    for size in (64, 128, 256, 512):
        target = folder / f'png/{size}px' / (stem + '.png')
        cairosvg.svg2png(bytestring=svg.encode(), output_width=size, output_height=size, write_to=str(target))
        with Image.open(target) as im:
            assert im.size == (size, size) and im.mode == 'RGBA'
            assert (80, 80, 80, 255) in im.getdata()
            lo, hi = im.getchannel('A').getextrema()
            assert lo < 255 and hi == 255, (name, size, lo, hi)
        if size == 512:
            embedded.append(base64.b64encode(target.read_bytes()).decode())
    target = folder / 'pdf' / (stem + '.pdf')
    # Preserve the existing vector PDF page dimensions and remove volatile metadata.
    import io
    buf = io.BytesIO(cairosvg.svg2pdf(bytestring=svg.encode(), output_width=128*4/3, output_height=128*4/3))
    writer = PdfWriter()
    page = PdfReader(buf).pages[0]
    writer.add_page(page)
    with target.open('wb') as out:
        writer.write(out)
    page = PdfReader(target).pages[0]
    assert abs(float(page.mediabox.width)-128)<.01 and abs(float(page.mediabox.height)-128)<.01
    stream = page.get_contents().get_data()
    assert re.search(rb'0\.3137\d* 0\.3137\d* 0\.3137\d* rg', stream)
block = 'const ICONS_GRAY = {\n' + ''.join(f'      {i}: "data:image/png;base64,{b}",\n' for i,b in enumerate(embedded)) + '    };'
for name in ('index.html', 'mmmlabel.html'):
    path = root / name
    data = path.read_text()
    data, count = re.subn(r'const ICONS_GRAY\s*=\s*\{[\s\S]*?\n    \};', lambda _: block, data)
    assert count == 1
    path.write_text(data)
assert len(list(folder.rglob('*.svg'))) == 30
assert len(list(folder.rglob('*.png'))) == 20
assert len(list(folder.rglob('*.pdf'))) == 5
print('55 gray assets and both embedded icon sets validated.')
