"""The website's eight demo sources and delivery formats."""
from dataclasses import dataclass
from pathlib import Path
import json
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'src/assets/demos'
OUTPUT = SOURCE / 'optimized/recordings'
REPORTS = ROOT / 'reports/media'


@dataclass(frozen=True)
class Demo:
    name: str
    source: str
    width: int = 896
    height: int = 504
    av1: bool = True
    fps: int | None = None
    canvas: tuple[int, int] | None = None
    poster_frame: int = 0
    h264_name: str | None = None

    @property
    def video(self):
        return self.h264_name or f'{self.name}-h264.mp4'

    @property
    def files(self):
        return [f'{self.name}.webp', self.video] + ([f'{self.name}-av1.mp4'] if self.av1 else [])

    @property
    def filters(self):
        # The two older scan demos preserve the original centered 1920x1080 canvas.
        if self.canvas:
            width, height = self.canvas
            return f'pad={width}:{height}:(ow-iw)/2:(oh-ih)/2:color=0x0c1020,scale={self.width}:{self.height}:out_color_matrix=bt709'
        return (f'scale={self.width}:{self.height}:force_original_aspect_ratio=decrease:force_divisible_by=2:out_color_matrix=bt709,'
                f'pad={self.width}:{self.height}:(ow-iw)/2:(oh-ih)/2:color=0x0c1020')


DEMOS = (
    Demo('containers', 'ContainersFilters_v20.gif'),
    Demo('images', 'Images_v20.gif'),
    Demo('data-visualization', 'imageTab2-new.gif', width=960, height=540, av1=False, fps=30,
         canvas=(1920, 1080), h264_name='data-visualization-540p-h264.mp4'),
    Demo('time-series', 'imageTab3-new.gif', width=960, height=540, av1=False, fps=30,
         canvas=(1920, 1080), poster_frame=200, h264_name='time-series-540p-h264.mp4'),
    Demo('metrics', 'ContainersMetrics_v20.gif'),
    Demo('cluster-metrics', 'KubernetesClusterHealthMetrics_v20.gif'),
    Demo('configurations', 'configuration.gif', width=960, height=540, av1=False, fps=30,
         h264_name='configurations-tight-540p-h264.mp4'),
    Demo('navigation', 'Navigation_v20.gif'),
)


def tool(name):
    executable = shutil.which(name)
    if not executable:
        raise SystemExit(f'{name} is required. Install FFmpeg and put its tools on PATH.')
    return executable


def run(*args):
    return subprocess.check_output([str(arg) for arg in args], text=True)


def probe(filename, gif=False):
    options = ['-min_delay', '1'] if gif else []
    return json.loads(run(tool('ffprobe'), '-v', 'error', *options, '-show_streams', '-show_format',
                          '-of', 'json', filename))
