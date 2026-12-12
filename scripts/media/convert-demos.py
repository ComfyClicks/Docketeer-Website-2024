"""Regenerate only the posters and H.264/AV1 videos used by the website."""
import argparse
import hashlib
import json
from pathlib import Path

from demos import DEMOS, OUTPUT, REPORTS, SOURCE, probe, run, tool


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output-dir', type=Path, default=OUTPUT,
                        help='Write assets elsewhere for review before replacing website files.')
    args = parser.parse_args()
    ffmpeg = tool('ffmpeg')
    encoders = run(ffmpeg, '-hide_banner', '-encoders')
    for encoder in ['libx264', 'libaom-av1', 'libwebp']:
        if encoder not in encoders:
            raise SystemExit(f'FFmpeg must include the {encoder} encoder.')
    tool('ffprobe')
    output = args.output_dir.resolve()
    output.mkdir(parents=True, exist_ok=True)
    REPORTS.mkdir(parents=True, exist_ok=True)
    records = []
    for demo in DEMOS:
        source = SOURCE / demo.source
        metadata = probe(source, gif=True)
        common = [ffmpeg, '-nostdin', '-v', 'error', '-y', '-min_delay', '1', '-ignore_loop', '1', '-i', source]
        poster = output / f'{demo.name}.webp'
        run(*common, '-vf', fr'select=eq(n\,{demo.poster_frame}),{demo.filters},format=bgra',
            '-frames:v', '1', '-c:v', 'libwebp', '-quality', '90', '-threads', '2', poster)
        filters = demo.filters + ',format=yuv420p' + (f',fps={demo.fps}' if demo.fps else '')
        video = ['-an', '-vf', filters, '-filter_threads', '2', '-fps_mode', 'cfr' if demo.fps else 'vfr',
                 '-g', '60', '-threads', '2', '-color_primaries', 'bt709', '-color_trc', 'bt709',
                 '-colorspace', 'bt709', '-color_range', 'tv', '-movflags', '+faststart']
        run(*common, *video, '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', output / demo.video)
        if demo.av1:
            run(*common, *video, '-c:v', 'libaom-av1', '-crf', '35', '-b:v', '0', '-cpu-used', '6',
                '-row-mt', '1', '-level', '3.0', output / f'{demo.name}-av1.mp4')
        record = {'name': demo.name, 'source': str(source),
                  'sourceSha256': hashlib.sha256(source.read_bytes()).hexdigest(),
                  'sourceDuration': float(metadata['format']['duration']),
                  'posterFrame': demo.poster_frame, 'files': [str(output / name) for name in demo.files]}
        records.append(record)
        print(f'Converted {demo.name}', flush=True)
    (REPORTS / 'conversion.json').write_text(json.dumps({'ffmpeg': run(ffmpeg, '-version').splitlines()[0],
                                                      'assets': records}, indent=2) + '\n')


if __name__ == '__main__':
    main()
