"""Optional asset preparation: PYTHONPATH=<fonttools installation> python3 scripts/subset-fonts.py.

Original font files stay untouched. Keep Latin coverage and every character in the
site's authored source; rerun when introducing content in additional languages.
FontTools and Brotli are authoring tools, not build or browser dependencies.
"""
from pathlib import Path
import json
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen

root = Path(__file__).resolve().parent.parent
characters = set(range(0x250)) | set(range(0x1e00, 0x1f00)) | set(range(0x2000, 0x2c00))
for file in (root / 'src').rglob('*'):
    if file.suffix in {'.tsx', '.ts', '.json', '.css'}:
        characters.update(map(ord, file.read_text()))

sources = {
    'HankenGrotesk_wght__1.woff2': 'HankenGrotesk-site.woff2',
    'Manrope_wght__1.woff2': 'Manrope-site.woff2',
    'Montserrat-Regular.woff2': 'Montserrat-site.woff2',
    'BricolageGrotesque-Semibold-14.woff2': 'BricolageGrotesque-site.woff2',
}
results = []
for source, target in sources.items():
    directory = root / 'public/fonts'
    original = TTFont(directory / source)
    font = TTFont(directory / source)
    options = subset.Options()
    options.layout_features = ['*']
    options.glyph_names = True
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(unicodes=characters)
    subsetter.subset(font)
    font.flavor = 'woff2'
    font.save(directory / target)
    optimized = TTFont(directory / target)
    original_map, optimized_map = original.getBestCmap(), optimized.getBestCmap()
    required = characters.intersection(original_map)
    assert required.issubset(optimized_map), source
    original_glyphs, optimized_glyphs = original.getGlyphSet(), optimized.getGlyphSet()
    for char in required:
        old, new = original_map[char], optimized_map[char]
        before, after = RecordingPen(), RecordingPen()
        original_glyphs[old].draw(before)
        optimized_glyphs[new].draw(after)
        assert before.value == after.value, (source, hex(char), 'outline')
        assert original['hmtx'][old] == optimized['hmtx'][new], (source, hex(char), 'metrics')
    # Variation axes and ranges survive subsetting, where present.
    if 'fvar' in original:
        assert [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in original['fvar'].axes] == [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in optimized['fvar'].axes]
    result = dict(source=source, optimized=target, before=(directory / source).stat().st_size, after=(directory / target).stat().st_size, verifiedCharacters=len(required))
    results.append(result)
    print(result)
(root / 'docs/font-subsets.json').write_text(json.dumps(results, indent=2) + '\n')
