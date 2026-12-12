"""Check the current demo assets, their source durations and full video decoding."""
import argparse
import hashlib
import json
from pathlib import Path

from demos import DEMOS, OUTPUT, REPORTS, SOURCE, probe, run, tool


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output-dir', type=Path, default=OUTPUT,
                        help='Validate assets generated in a separate review directory.')
    args = parser.parse_args()
    output = args.output_dir.resolve()
    ffmpeg = tool('ffmpeg')
    tool('ffprobe')
    records = []
    expected = {name for demo in DEMOS for name in demo.files}
    actual = {path.name for path in output.iterdir() if path.is_file()}
    if actual != expected:
        raise SystemExit(f'Demo asset mismatch. Missing: {sorted(expected - actual)}; unexpected: {sorted(actual - expected)}')
    for demo in DEMOS:
        duration = float(probe(SOURCE / demo.source, gif=True)['format']['duration'])
        for name in demo.files:
            path = output / name
            data = probe(path)
            if len(data['streams']) != 1:
                raise SystemExit(f'{name}: expected one video/image stream with no audio')
            stream = data['streams'][0]
            codec = 'webp' if name.endswith('.webp') else 'av1' if name.endswith('-av1.mp4') else 'h264'
            if (stream['codec_name'], stream['width'], stream['height']) != (codec, demo.width, demo.height):
                raise SystemExit(f'{name}: wrong codec or dimensions')
            if codec != 'webp':
                if abs(float(data['format']['duration']) - duration) > 0.1:
                    raise SystemExit(f'{name}: duration differs from its source GIF')
                if codec == 'av1' and stream['level'] != 4:
                    raise SystemExit(f'{name}: expected AV1 level 3.0 to match the website codec hint')
                if stream['pix_fmt'] != 'yuv420p':
                    raise SystemExit(f'{name}: expected 8-bit 4:2:0 video')
            # Decode the entire video/image, failing on any corrupt frame.
            run(ffmpeg, '-nostdin', '-v', 'error', '-xerror', '-threads', '2', '-i', path,
                '-map', '0:v:0', '-f', 'null', '-')
            records.append({'file': str(path), 'codec': codec, 'width': stream['width'], 'height': stream['height'],
                            'bytes': path.stat().st_size, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()})
        print(f'Validated {demo.name}', flush=True)
    REPORTS.mkdir(parents=True, exist_ok=True)
    (REPORTS / 'decode-validation.json').write_text(json.dumps(records, indent=2) + '\n')
    print(f'Validated all {len(records)} website demo assets.')


if __name__ == '__main__':
    main()
