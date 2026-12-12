"""Create the Design Systems preview from the existing portfolio recording.

Usage: python3 scripts/media/smooth-design-systems-preview.py /path/to/ffmpeg
The source recording stays unchanged. Only pacing and transitions are edited.
"""
import subprocess
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[2]
source = root / 'public/assets/development-cases/portfolio-platform-preview.mp4'
output = root / 'public/assets/development-cases/design-systems-preview.mp4'
# Boundaries measured from the source's page and UI-state cuts.
shots = [(0, .75), (.75, 1.416667), (1.416667, 2.208333),
         (2.208333, 3.083333), (3.083333, 3.75), (3.75, 6.875)]
filters = []
for index, (start, end) in enumerate(shots):
    filters.append(
        f'[0:v]trim=start={start}:end={end},setpts=PTS-STARTPTS,'
        f'fps=30,tpad=stop_mode=clone:stop_duration=3,trim=duration=2.3,'
        f'settb=AVTB,format=yuv420p[s{index}]'
    )
filters.append('[s0]split=2[first][loop-source]')
filters.append('[loop-source]trim=duration=0.5,setpts=PTS-STARTPTS,fps=30,settb=AVTB[loop]')
previous = 'first'
for index in range(1, len(shots)):
    result = f'fade{index}'
    filters.append(f'[{previous}][s{index}]xfade=transition=fade:duration=0.5:offset={index * 1.8:.1f}[{result}]')
    previous = result
filters.append(f'[{previous}][loop]xfade=transition=fade:duration=0.5:offset=10.8[out]')
subprocess.run([
    sys.argv[1] if len(sys.argv) > 1 else 'ffmpeg', '-hide_banner', '-y',
    '-i', str(source), '-filter_complex', ';'.join(filters), '-map', '[out]',
    '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '20',
    '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart', str(output),
], check=True)
